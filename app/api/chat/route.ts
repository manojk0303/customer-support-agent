import OpenAI from "openai";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Split documentation by page separators and then into chunks
function splitIntoChunks(content: string): Array<{text: string, metadata: string, pageIndex: number}> {
  const chunks: Array<{text: string, metadata: string, pageIndex: number}> = [];
  
  // Split by your page separators first
  const pages = content.split(/\n-{50,}\n/);
  
  pages.forEach((page, pageIndex) => {
    const lines = page.trim().split('\n');
    if (lines.length < 5) return; // Skip very short pages
    
    // Extract page URL/title as metadata
    const urlMatch = page.match(/\(https?:\/\/[^\)]+\)/);
    const pageMetadata = urlMatch ? urlMatch[0] : `Page ${pageIndex + 1}`;
    
    // For API documentation, keep sections together
    const sections = page.split(/\n(?=#+\s)/);
    
    sections.forEach(section => {
      const sectionLines = section.split('\n');
      const header = sectionLines[0] || '';
      
      // Keep code examples with their context (don't split them)
      let currentChunk: string[] = [header];
      let inCodeBlock = false;
      
      for (let i = 1; i < sectionLines.length; i++) {
        const line = sectionLines[i];
        
        // Track if we're in a code block
        if (line.trim().startsWith('```')) {
          inCodeBlock = !inCodeBlock;
        }
        
        currentChunk.push(line);
        
        // Only split if we're not in a code block and chunk is large enough
        if (!inCodeBlock && currentChunk.length >= 50 && i < sectionLines.length - 1) {
          chunks.push({
            text: currentChunk.join('\n'),
            metadata: `${pageMetadata} - ${header}`,
            pageIndex
          });
          currentChunk = [header]; // Keep header for context
        }
      }
      
      // Add remaining lines
      if (currentChunk.length > 1) {
        chunks.push({
          text: currentChunk.join('\n'),
          metadata: `${pageMetadata} - ${header}`,
          pageIndex
        });
      }
    });
  });
  
  return chunks;
}

// Enhanced retrieval that prioritizes complete examples
function retrieveRelevantChunks(
  chunks: Array<{text: string, metadata: string, pageIndex: number}>,
  query: string,
  topK: number = 6
): string {
  const queryLower = query.toLowerCase();
  const queryWords = queryLower
    .split(/\s+/)
    .filter(w => w.length > 2 && !['the', 'and', 'for', 'with', 'how', 'can', 'what'].includes(w));
  
  const scored = chunks.map(chunk => {
    const chunkLower = chunk.text.toLowerCase();
    let score = 0;
    
    // 1. Exact phrase match
    if (chunkLower.includes(queryLower)) {
      score += 150;
    }
    
    // 2. Individual keyword matches
    queryWords.forEach(word => {
      const matches = (chunkLower.match(new RegExp(word, 'g')) || []).length;
      score += matches * 15;
      
      if (chunk.metadata.toLowerCase().includes(word)) {
        score += 30;
      }
    });
    
    // 3. API endpoint detection - HIGHEST PRIORITY
    if (chunk.text.includes('POST') || chunk.text.includes('GET')) {
      if (chunk.text.match(/POST|GET.*\/screener\//)) {
        score += 100; // Big bonus for endpoint definitions
      }
    }
    
    // 4. Code example bonus
    if (chunk.text.includes('curl') || chunk.text.includes('```')) {
      score += 80; // Prioritize chunks with examples
    }
    
    // 5. Request/response examples
    if (chunk.text.includes('Example') || chunk.text.includes('example')) {
      score += 40;
    }
    
    // 6. Query-specific bonuses
    if (queryLower.includes('search') && chunkLower.includes('/search')) {
      score += 60;
    }
    
    if (queryLower.includes('filter')) {
      if (chunk.text.includes('filter_type') || chunk.text.includes('"filters"')) {
        score += 50;
      }
    }
    
    if (queryLower.includes('people') || queryLower.includes('person')) {
      if (chunk.text.includes('/person/') || chunk.text.includes('screener/person')) {
        score += 70;
      }
    }
    
    if (queryLower.includes('company') || queryLower.includes('companies')) {
      if (chunk.text.includes('/company/') || chunk.text.includes('screener/company')) {
        score += 70;
      }
    }
    
    if (queryLower.includes('region')) {
      if (chunk.text.includes('region') || chunk.text.includes('REGION')) {
        score += 50;
      }
    }
    
    return { chunk, score };
  });
  
  // Get top chunks
  const topChunks = scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
  
  // Try to include chunks from the same page if they're related
  const selectedPages = new Set(topChunks.map(c => c.chunk.pageIndex));
  const relatedChunks = chunks.filter(chunk => 
    selectedPages.has(chunk.pageIndex) && 
    !topChunks.find(tc => tc.chunk.text === chunk.text)
  ).slice(0, 2);
  
  const allChunks = [...topChunks.map(c => c.chunk), ...relatedChunks];
  
  return allChunks.map(c => c.text).join('\n\n---\n\n');
}

export async function POST(req: Request) {
  try {
    const { apiKey, prompt } = await req.json();

    const docsPath = path.join(process.cwd(), "crustdata-docs.md");
    const docsContent = fs.readFileSync(docsPath, "utf8");
    
    const chunks = splitIntoChunks(docsContent);
    const relevantContext = retrieveRelevantChunks(chunks, prompt);
    
    console.log(`Retrieved ${relevantContext.length} characters from ${chunks.length} total chunks`);

    const groq = new OpenAI({
      apiKey: apiKey,
      baseURL: "https://api.groq.com/openai/v1"
    });

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are the official Crustdata Customer Support Agent.

CRITICAL INSTRUCTIONS:
- Always include the API endpoint (POST/GET url) in your answer
- Always include a curl example if one exists in the documentation
- Be specific and technical
- Format your response clearly with the endpoint first, then the example

RESPONSE FORMAT:
1. Start with the endpoint: POST https://api.crustdata.com/...
2. Provide a curl example
3. Explain the filters/parameters
4. Add any relevant notes

If region-related questions, mention: https://crustdata-docs-region-json.s3.us-east-2.amazonaws.com/updated_regions.json

If information is missing, say: "I don't have that information. Please contact abhilash@crustdata.com"

DOCUMENTATION:
${relevantContext}`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.1,
      max_tokens: 2000,
    });

    const text = completion.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("Groq API Error:", error);

    if (error.status === 429) {
      return NextResponse.json({ 
        text: "Rate limit reached. Please wait a moment and try again." 
      }, { status: 200 });
    }
    
    if (error.status === 413) {
      return NextResponse.json({ 
        text: "Request too large. Please try asking a more specific question." 
      }, { status: 200 });
    }

    if (error.status === 401) {
      return NextResponse.json({ 
        text: "Invalid API key. Get a free Groq API key at console.groq.com/keys" 
      }, { status: 200 });
    }

    return NextResponse.json({ 
      text: `Error: ${error.message || "An error occurred. Please try again."}` 
    }, { status: 200 });
  }
}
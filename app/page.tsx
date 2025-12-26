"use client";
import { useState } from "react";
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function CrustdataChat() {
  const [apiKey, setApiKey] = useState("");
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey, prompt: input }),
      });
      const data = await res.json();
      setResponse(data.text);
    } catch (err) {
      setResponse("Error connecting to the support agent. Check your API key and connection.");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#0f1117] text-gray-100 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Crustdata Support Agent
            </h1>
            <p className="text-gray-400 mt-1">Level 0: Technical API Assistant</p>
          </div>
          <div className="flex items-center gap-2 bg-gray-900 px-3 py-1.5 rounded-full border border-gray-800">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-medium text-gray-300 uppercase tracking-wider">System Ready</span>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-8">
          {/* Controls Card */}
          <section className="bg-[#161b22] rounded-xl border border-gray-800 p-6 shadow-xl">
            <div className="mb-6">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                Groq API Configuration 
              </label>
              <a href="https://console.groq.com/keys" className="block text-xs font-semibold text-blue-500 underline uppercase tracking-widest mb-2" target="_blank" rel="noopener noreferrer">Get API Key here</a>

              <input 
                type="password"
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-600"
                placeholder="Paste your Groq API key here..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                Technical Query
              </label>
              <textarea
                className="w-full bg-[#0d1117] border border-gray-700 rounded-lg p-4 text-sm min-h-[120px] focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-600 resize-none"
                placeholder="Ex: How do I search for engineers at OpenAI in San Francisco?"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                required
              />
              <button 
                disabled={loading || !apiKey}
                className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-lg disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors shadow-lg shadow-blue-900/20"
              >
                {loading ? (
                  <span className="flex items-center gap-2 justify-center">
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : "Ask Support Agent"}
              </button>
            </form>
          </section>

          {/* Response Section */}
          {response && (
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-[#161b22] rounded-xl border border-gray-800 overflow-hidden shadow-2xl">
                <div className="bg-[#1c2128] px-6 py-3 border-b border-gray-800 flex justify-between items-center">
                  <h2 className="text-sm font-semibold text-blue-400">Response Analysis</h2>
                  <button 
                    onClick={() => navigator.clipboard.writeText(response)}
                    className="text-xs text-gray-500 hover:text-white transition-colors"
                  >
                    Copy Output
                  </button>
                </div>
                <div className="p-6 overflow-x-auto">
                  <div className="prose prose-invert max-w-none">
                    <ReactMarkdown
                      components={{
                        code(props) {
                          const {node, inline, className, children, ...rest} = props as any;
                          const match = /language-(\w+)/.exec(className || '');
                          return !inline && match ? (
                            <SyntaxHighlighter
                              style={vscDarkPlus}
                              language={match[1]}
                              PreTag="div"
                              {...rest}
                            >
                              {String(children).replace(/\n$/, '')}
                            </SyntaxHighlighter>
                          ) : (
                            <code className="bg-gray-800 px-1.5 py-0.5 rounded text-sm text-blue-300" {...rest}>
                              {children}
                            </code>
                          );
                        },
                        h1: ({children}) => <h1 className="text-2xl font-bold text-white mt-6 mb-4">{children}</h1>,
                        h2: ({children}) => <h2 className="text-xl font-bold text-white mt-5 mb-3">{children}</h2>,
                        h3: ({children}) => <h3 className="text-lg font-bold text-white mt-4 mb-2">{children}</h3>,
                        p: ({children}) => <p className="text-gray-300 mb-4 leading-relaxed">{children}</p>,
                        ul: ({children}) => <ul className="list-disc ml-6 text-gray-300 mb-4 space-y-2">{children}</ul>,
                        ol: ({children}) => <ol className="list-decimal ml-6 text-gray-300 mb-4 space-y-3">{children}</ol>,
                        li: ({children}) => <li className="text-gray-300 pl-2">{children}</li>,
                        a: ({children, href}) => <a href={href} className="text-blue-400 hover:text-blue-300 underline" target="_blank" rel="noopener noreferrer">{children}</a>,
                        strong: ({children}) => <strong className="text-white font-semibold">{children}</strong>,
                        blockquote: ({children}) => <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-400 my-4">{children}</blockquote>,
                      }}
                    >
                      {response}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Footer info */}
        <footer className="mt-12 text-center border-t border-gray-800 pt-8">
          <p className="text-sm text-gray-500">
            For further assistance, reach out to <a href="mailto:abhilash@crustdata.com" className="text-blue-500 hover:underline">abhilash@crustdata.com</a>
          </p>
        </footer>
      </div>
    </main>
  );
}

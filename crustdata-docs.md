
# Documentation Data

(https://docs.crustdata.com/docs/intro)

This is a sample of our Full API suite. To see our full offering including Watcher, advanced search, and more [Request demo now](https://crustdata.com/demo) →

On this page

The Crustdata API provides comprehensive, programmatic access to a vast array of firmographic data and growth metrics for companies worldwide. Drawing from over 16 diverse datasets, including headcount metrics, employer reviews, product reviews, social media metrics, web traffic analytics, App Store reviews, Play Store data, and news sources, our API offers a holistic view of company performance and market presence. This rich data ecosystem enables deep insights into company structures, industry positioning, social media impact, and growth trajectories.

This comprehensive documentation outlines the various API endpoints available through the Crustdata API, detailing the request parameters and response schemas for each call. It serves as your guide to effectively integrate and leverage our extensive dataset in your applications.

## Need Assistance? [​](https://docs.crustdata.com/docs/intro/\#need-assistance "Direct link to Need Assistance?")

If you have any questions about the API, encounter any issues, or need further clarification on the documentation:
Reach out to [abhilash@crustdata.com](mailto:abhilash@crustdata.com).

## Stay Updated [​](https://docs.crustdata.com/docs/intro/\#stay-updated "Direct link to Stay Updated")

For the latest updates, feature releases, and API changes, please:

- Check our Changelog regularly
- Subscribe to our Developer Newsletter

- [Need Assistance?](https://docs.crustdata.com/docs/intro/#need-assistance)
- [Stay Updated](https://docs.crustdata.com/docs/intro/#stay-updated)


---------------------------------------------------------------------------------------------------------------------------

(https://docs.crustdata.com/docs/discover/company-data-api)

This is a sample of our Full API suite. To see our full offering including Watcher, advanced search, and more [Request demo now](https://crustdata.com/demo) →

On this page

Crustdata empowers you to enrich your data with comprehensive information about companies from multiple sources.

1. Company Enrichment API
2. Company Discovery: Screening API

## Company Enrichment API [​](https://docs.crustdata.com/docs/discover/company-data-api/\#company-enrichment-api "Direct link to Company Enrichment API")

This endpoint enriches company data by retrieving detailed information about one or multiple companies using either their domain, name, or ID.

### Key Features [​](https://docs.crustdata.com/docs/discover/company-data-api/\#key-features "Direct link to Key Features")

- Multi-company enrichment in one call
- Customize the response by specifying exactly which fields you want to retrieve
- Capability to enrich companies real-time if the company is not present in our database
- Enriched information about organizations from our extensive dataset, for example: Headcount Metrics, Employer Reviews, Product Reviews, Web Traffic, News Articles, etc.

### Using the `fields` Parameter [​](https://docs.crustdata.com/docs/discover/company-data-api/\#using-the-fields-parameter "Direct link to using-the-fields-parameter")

The `fields` parameter allows you to customize the response by specifying exactly which fields you want to retrieve. This can help reduce payload size and improve performance.

tip

- **Nested Fields:** You can specify nested fields up to the levels defined in the response structure. Fields nested beyond the allowed levels or within lists (arrays) cannot be individually accessed.
- **Default Fields:**
  - **Top-Level Non-Object Fields:** If you do not specify the `fields` parameter, the response will include all top-level non-object fields by default (e.g., `company_name`, `company_id`).
  - **Object Fields:** By default, the response **will not include** object fields like `decision_makers` and `founders.profiles`, even if you have access to them. To include these fields, you must explicitly specify them using the `fields` parameter.
- **User Permissions:** Access to certain fields may be restricted based on your user permissions. If you request fields you do not have access to, the API will return an error indicating unauthorized access.

### Usage [​](https://docs.crustdata.com/docs/discover/company-data-api/\#usage "Direct link to Usage")

You can try out this API [**here**](https://docs.crustdata.com/api#tag/company-api/GET/screener/company).

#### Company Enrichment with `company_domain` [​](https://docs.crustdata.com/docs/discover/company-data-api/\#company-enrichment-with-company_domain "Direct link to company-enrichment-with-company_domain")

Ideal for users who have one or more company website domains and need to fetch detailed profiles.

```bash
curl 'https://api.crustdata.com/screener/company?company_domain=hubspot.com,google.com' \ --header 'Accept: application/json, text/plain, */*' \ --header 'Accept-Language: en-US,en;q=0.9' \ --header 'Authorization: Token $token'
```

#### Company Enrichment with specific fields [​](https://docs.crustdata.com/docs/discover/company-data-api/\#company-enrichment-with-specific-fields "Direct link to Company Enrichment with specific fields")

```bash
curl 'https://api.crustdata.com/screener/company?company_domain=swiggy.com&fields=company_name,headcount.headcount' \ --header 'Authorization: Token $token' \ --header 'Accept: application/json
```

#### Getting recently posted jobs and news articles for a company [​](https://docs.crustdata.com/docs/discover/company-data-api/\#getting-recently-posted-jobs-and-news-articles-for-a-company "Direct link to Getting recently posted jobs and news articles for a company")

```bash
curl 'https://api.crustdata.com/screener/company?company_domain=hubspot.com&fields=job_openings,news_articles' \ --header 'Authorization: Token $token' \ --header 'Accept: application/json
```

#### Realtime Company Enrichment [​](https://docs.crustdata.com/docs/discover/company-data-api/\#realtime-company-enrichment "Direct link to Realtime Company Enrichment")

If a company may not be tracked by Crustdata, but you want to enrich them within 10 minutes of the request, you can use this option.

```bash
curl --location 'https://api.crustdata.com/screener/company?company_domain=hubspot.com&enrich_realtime=True' \
--header 'Accept: application/json, text/plain, /' \
--header 'Accept-Language: en-US,en;q=0.9' \
--header 'Authorization: Token $token'
```

## Company Discovery: Screening API [​](https://docs.crustdata.com/docs/discover/company-data-api/\#company-discovery-screening-api "Direct link to Company Discovery: Screening API")

The Company Discovery API allows you to screen and filter companies based on various growth and firmographic criteria.

### Key Features [​](https://docs.crustdata.com/docs/discover/company-data-api/\#key-features-1 "Direct link to Key Features")

- You can provide complex filters to discover companies.
- You can enrich these companies with the previous Enrichment API.

### Usage [​](https://docs.crustdata.com/docs/discover/company-data-api/\#usage-1 "Direct link to Usage")

Below are examples of queries you can execute through this API. Try it out [**here**](https://docs.crustdata.com/api#tag/company-api/POST/screener/screen/).

#### Companies that have raised more than $5M in funding and have 50+ employees and majority of employees are in USA [​](https://docs.crustdata.com/docs/discover/company-data-api/\#companies-that-have-raised-more-than-5m-in-funding-and-have-50-employees-and-majority-of-employees-are-in-usa "Direct link to Companies that have raised more than $5M in funding and have 50+ employees and majority of employees are in USA")

To get companies that meet the following criteria:

- Have raised > $5,000,000 in total funding AND
- Have headcount > 50 AND
- Have largest headcount country as USA

Crustdata's `company_id` is a unique, unchanging numeric identifier for each company in our database. Use this request to retrieve information for companies with specific `company_id` values.

```bash
curl 'https://api.crustdata.com/screener/screen/' \
-H 'Accept: application/json, text/plain, /' \
-H 'Accept-Language: en-US,en;q=0.9' \
-H 'Authorization: Token $auth_token' \
-H 'Connection: keep-alive' \
-H 'Content-Type: application/json' \
-H 'Origin: https://crustdata.com' \
--data-raw '{
    "filters": {
      "op": "and",
      "conditions": [\
                {\
                  "column": "total_investment_usd",\
                  "type": "=>",\
                  "value": 5000000,\
                  "allow_null": false\
                },\
                {\
                  "column": "headcount",\
                  "type": "=>",\
                  "value": 50,\
                  "allow_null": false\
                },\
                {\
                  "column": "largest_headcount_country",\
                  "type": "(.)",\
                  "value": "USA",\
                  "allow_null": false\
                }\
      ]
    },
    "hidden_columns": [],
    "offset": 0,
    "count": 100,
    "sorts": []
  }' \
--compressed
```

#### Companies with given website domains (exact match) [​](https://docs.crustdata.com/docs/discover/company-data-api/\#companies-with-given-website-domains-exact-match "Direct link to Companies with given website domains (exact match)")

This request retrieves metrics for companies whose `company_website_domain` exactly matches any of the specified domains.

```bash
curl 'https://api.crustdata.com/screener/screen/' \
  -H 'Authorization: Token $auth_token' \
  -H 'Content-Type: application/json' \
  --data-raw '{
    "filters": {
        "op": "or",
        "conditions": [\
                {"column": "company_website_domain", "type": "=", "value": "kets-quantum.com", "allow_null": false},\
                {"column": "company_website_domain", "type": "=", "value": "kasada.io", "allow_null": false},\
                {"column": "company_website_domain", "type": "=", "value": "nisos.com", "allow_null": false},\
                {"column": "company_website_domain", "type": "=", "value": "nonamesecurity.com", "allow_null": false},\
                {"column": "company_website_domain", "type": "=", "value": "medigate.io", "allow_null": false}\
            ]
    },
    "hidden_columns": [],
    "offset": 0,
    "count": 100,
    "sorts": []
}' \
  --compressed
```

#### Companies with 31 to 50% of their employees skilled in "quality assurance" [​](https://docs.crustdata.com/docs/discover/company-data-api/\#companies-with-31-to-50-of-their-employees-skilled-in-quality-assurance "Direct link to Companies with 31 to 50% of their employees skilled in \"quality assurance\"")

```bash
curl 'https://api.crustdata.com/screener/screen/' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Token $token' \
  --data-raw '{
    "filters":{
      "op":"and",
      "conditions":[\
        {"column": "employee_skills_31_to_50_pct", "type":"(.)", "value":"quality assurance", "allow_null":false}\
      ]
  },"offset":0,"count":150}' \
  --compressed
```



---------------------------------------------------------------------------------------------------------------------------

(https://docs.crustdata.com/docs/discover/people-data-api)

This is a sample of our Full API suite. To see our full offering including Watcher, advanced search, and more [Request demo now](https://crustdata.com/demo) →

On this page

Crustdata empowers you to enrich your data with comprehensive information about individuals from multiple public sources. We offer three distinct APIs for people data:

1. People Enrichment API
2. Social Posts API

## People Enrichment [​](https://docs.crustdata.com/docs/discover/people-data-api/\#people-enrichment "Direct link to People Enrichment")

This API allows you to retrieve enriched data for one or more LinkedIn profiles in a single request.

### Key Features [​](https://docs.crustdata.com/docs/discover/people-data-api/\#key-features "Direct link to Key Features")

- Multi-profile enrichment in one call
- Auto-enrichment for unfound profiles within 30-60 minutes
- Retrieval of newly enriched data after the auto-enrichment period

### Usage [​](https://docs.crustdata.com/docs/discover/people-data-api/\#usage "Direct link to Usage")

You can explore and test this API [**here**](https://docs.crustdata.com/api#tag/people-api/GET/screener/person/enrich).

```bash
curl 'https://api.crustdata.com/screener/person/enrich?linkedin_profile_url=https://www.linkedin.com/in/dtpow/,https://www.linkedin.com/in/janedoe/' \
  --header 'Authorization: Token $auth_token'
```

tip

If data for a profile is not immediately available, wait at least 60 minutes before querying again to retrieve the auto-enriched data.

## Social Posts by Person API [​](https://docs.crustdata.com/docs/discover/people-data-api/\#social-posts-by-person-api "Direct link to Social Posts by Person API")

This API retrieves recent social posts and related engagement metrics for a specified person.

### Key Features [​](https://docs.crustdata.com/docs/discover/people-data-api/\#key-features-1 "Direct link to Key Features")

- Ideal for users who want to fetch recent social posts and engagement data for a specific person or company.
- Results limited to 20 per request
- Pagination support for accessing more results

### Usage [​](https://docs.crustdata.com/docs/discover/people-data-api/\#usage-1 "Direct link to Usage")

You can try out this API [**here**](https://docs.crustdata.com/api#tag/people-api/GET/screener/social_posts).

```bash
curl 'https://api.crustdata.com/screener/social_posts?person_linkedin_url=https://linkedin.com/in/abhilash-chowdhary&page=1' \
  --header 'Accept: application/json, text/plain, */*' \
  --header 'Accept-Language: en-US,en;q=0.9' \
  --header 'Authorization: Token $auth_token'
```

The response provides a list of recent social posts for the specified company, including post content, engagement metrics, and detailed social profile information of users who interacted with the posts.

warning

Latency: The data is fetched in real-time so the latency for this endpoint is between 30 to 60 seconds depending on number of reactions for all the posts in the page


---------------------------------------------------------------------------------------------------------------------------
(https://docs.crustdata.com/docs/discover/company-search-api-via-filters)

This is a sample of our Full API suite. To see our full offering including Watcher, advanced search, and more [Request demo now](https://crustdata.com/demo) →

On this page

The Company Search API allows you to search for company profiles based on various filters, providing detailed information about companies that match your criteria. This guide will help you understand how to make queries to the API using filters, with easy-to-follow examples.

## Endpoint [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#endpoint "Direct link to Endpoint")

```text
POST /screener/company/search
```

## Authentication [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#authentication "Direct link to Authentication")

Include your Bearer token in the `Authorization` header of your request.

## Request [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#request "Direct link to Request")

### Headers [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#headers "Direct link to Headers")

- `Content-Type: application/json`
- `Authorization: Bearer <your_token>`

### Body Parameters [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#body-parameters "Direct link to Body Parameters")

- `filters` (array): An array of filter objects specifying your search criteria.
- `page` (integer): The page number for pagination.

### Building Filters [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#building-filters "Direct link to Building Filters")

Each filter in the `filters` array is an object that specifies a `filter_type` and associated parameters. You can combine multiple filters to refine your search results.

For detailed information on how to build filters, including valid `filter_type` values and their usage, refer to [**How to Build Filters**](https://docs.crustdata.com/docs/discover/how-to-build-filters).

### Example Request [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#example-request "Direct link to Example Request")

#### Example 1: Companies with Large Headcounts and High Revenue Outside the US [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#example-1-companies-with-large-headcounts-and-high-revenue-outside-the-us "Direct link to Example 1: Companies with Large Headcounts and High Revenue Outside the US")

To find companies with headcounts over 1,000 employees, annual revenue between $1 million and $500 million USD, excluding companies in the United States:

```json
{
  "filters": [\
    {\
      "filter_type": "COMPANY_HEADCOUNT",\
      "type": "in",\
      "value": ["1,001-5,000", "5,001-10,000", "10,001+"]\
    },\
    {\
      "filter_type": "ANNUAL_REVENUE",\
      "type": "between",\
      "value": { "min": 1, "max": 500 },\
      "sub_filter": "USD"\
    },\
    {\
      "filter_type": "REGION",\
      "type": "not in",\
      "value": ["United States"]\
    }\
  ],
  "page": 1
}
```

#### Example 2: Companies with Recent Funding Events [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#example-2-companies-with-recent-funding-events "Direct link to Example 2: Companies with Recent Funding Events")

To find companies that have had funding events in the past 12 months:

```json
{
  "filters": [\
    {\
      "filter_type": "ACCOUNT_ACTIVITIES",\
      "type": "in",\
      "value": ["Funding events in past 12 months"]\
    }\
  ],
  "page": 1
}
```

## Response [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#response "Direct link to Response")

### Successful Response (200 OK) [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#successful-response-200-ok "Direct link to Successful Response (200 OK)")

A successful response returns a JSON object containing:

- `companies`: An array of company objects matching your filters.
- `total_display_count`: The total number of results available for your query.

#### Example Response [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#example-response "Direct link to Example Response")

```json
{
  "companies": [\
        {\
            "name": "Mashreq",\
            "description": "Disclaimer: Mashreq will never ask for your bank related information via phone call, SMS or email. We will also never contact you from a mobile number to resolve your query. More than half a century old, we proudly think like a challenger, startup, and innovator in banking and finance, powered by a diverse and dynamic team who put customers first. Together, we pioneer key innovations and developments in banking and financial services. Our mandate? To help customers find their way to Rise Every Day, partnering with them through the highs and lows to help them reach their goals and unlock their unique vision of success. Join Mashreq and find your way to Rise Every Day.",\
            "linkedin_company_url": "https://www.linkedin.com/company/mashreq-uae/",\
            "website": "http://www.mashreq.com/rise",\
            "industry": "Banking",\
            "company_type": "Public Company",\
            "founded_year": 1967,\
            "location": "Dubai, Dubai, United Arab Emirates",\
            "headquarters": {\
                "country": "United Arab Emirates",\
                "geographicArea": "UAE",\
                "city": "Dubai",\
                "line1": "Mashreq Bank PSC, Umniyati Street (off Al Asayel Street Burj Khalifa Community"\
            },\
            "employee_count": 9085,\
            "employee_count_range": "1001-5000",\
            "employee_growth_percentages": [\
                {\
                    "timespan": "SIX_MONTHS",\
                    "percentage": 2\
                },\
                {\
                    "timespan": "YEAR",\
                    "percentage": 5\
                },\
                {\
                    "timespan": "TWO_YEAR",\
                    "percentage": 15\
                }\
            ],\
            "specialties": [\
                "Retail Banking",\
                "Corporate Banking",\
                "SME Banking",\
                "Islamic Banking",\
                "Treasury and Capital Markets",\
                "Digital Banking",\
                "Financial Institutions",\
                "Global Trade Banking",\
                "Wholesale Banking",\
                "International Banking"\
            ],\
            "revenue_range": {\
                "estimatedMinRevenue": {\
                    "amount": 500.0,\
                    "unit": "MILLION",\
                    "currencyCode": "USD"\
                },\
                "estimatedMaxRevenue": {\
                    "amount": 1.0,\
                    "unit": "BILLION",\
                    "currencyCode": "USD"\
                }\
            },\
            "decision_makers_count": "681",\
            "logo_urls": {\
                "200x200": "...",\
                "100x100": "...",\
                "400x400": "..."\
      }\
    },\
    // More company objects...\
  ],
  "total_display_count": 120
}
```

### Error Response (400 Bad Request) [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#error-response-400-bad-request "Direct link to Error Response (400 Bad Request)")

If your filters are invalid or there is an error processing your request, you will receive an error message:

```json
{
  "error": "Failed to parse filters"
}
```

## Usage Notes [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#usage-notes "Direct link to Usage Notes")

- **Pagination**: Each request returns up to 25 results. Use the `page` parameter to access additional results.
- **Combining Filters**: You can combine multiple filters to narrow down your search. Filters are combined using logical `AND` operations.
- **Valid Values**: Ensure you're using valid values for each `filter_type`. Refer to [How to Build Filters](https://docs.crustdata.com/docs/discover/how-to-build-filters) for a comprehensive list of filter types and acceptable values.
- **Authentication**: A valid Bearer token is required for all requests. Ensure your token has the necessary permissions.

## Additional Examples [​](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/\#additional-examples "Direct link to Additional Examples")

Explore more examples and learn how to build complex queries in the [How to Build Filters](https://docs.crustdata.com/docs/discover/how-to-build-filters) guide.

- [Endpoint](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#endpoint)
- [Authentication](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#authentication)
- [Request](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#request)
  - [Headers](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#headers)
  - [Body Parameters](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#body-parameters)
  - [Building Filters](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#building-filters)
  - [Example Request](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#example-request)
- [Response](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#response)
  - [Successful Response (200 OK)](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#successful-response-200-ok)
  - [Error Response (400 Bad Request)](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#error-response-400-bad-request)
- [Usage Notes](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#usage-notes)
- [Additional Examples](https://docs.crustdata.com/docs/discover/company-search-api-via-filters/#additional-examples)

---------------------------------------------------------------------------------------------------------------------------
(https://docs.crustdata.com/docs/discover/people-search-api-via-filters)

This is a sample of our Full API suite. To see our full offering including Watcher, advanced search, and more [Request demo now](https://crustdata.com/demo) →

On this page

The **People Search API via Filters** allows you to search for detailed professional profiles based on custom filters. This API provides real-time results, making it a powerful tool for gathering information about professionals matching specific criteria.

## When to Use [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#when-to-use "Direct link to When to Use")

Use this API when you need to retrieve professional profiles that match certain criteria, such as industry, job title, location, company size, and more. It's ideal for:

## How to Make a Request [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#how-to-make-a-request "Direct link to How to Make a Request")

To use this API, send a `POST` request to the following endpoint:

```text
POST /screener/person/search
```

### Authentication [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#authentication "Direct link to Authentication")

Include your Bearer token in the `Authorization` header.

### Headers [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#headers "Direct link to Headers")

- `Content-Type: application/json`
- `Authorization: Bearer <your_token>`

### Body Parameters [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#body-parameters "Direct link to Body Parameters")

- `filters` (array): An array of filter objects specifying your search criteria.
- `page` (integer): The page number for pagination.

### Building Filters [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#building-filters "Direct link to Building Filters")

Filters allow you to refine your search results by various criteria. Each filter object should include:

- `filter_type`: The type of filter you want to apply.
- `type`: The operation type (e.g., `in`, `not in`, `between`).
- `value`: The value or range of values for the filter.

Refer to [**How to Build Filters**](https://docs.crustdata.com/docs/discover/how-to-build-filters) for a comprehensive guide on creating filters, including valid `filter_type` and `value` options.

### Example Requests [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#example-requests "Direct link to Example Requests")

#### Example 1: Find Senior Executives in Technology Companies [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#example-1-find-senior-executives-in-technology-companies "Direct link to Example 1: Find Senior Executives in Technology Companies")

To find senior-level professionals in technology companies with more than 500 employees:

```json
{
  "filters": [\
    {\
      "filter_type": "INDUSTRY",\
      "type": "in",\
      "value": ["Technology", "Information Technology and Services"]\
    },\
    {\
      "filter_type": "COMPANY_HEADCOUNT",\
      "type": "in",\
      "value": ["501-1,000", "1,001-5,000", "5,001-10,000", "10,001+"]\
    },\
    {\
      "filter_type": "SENIORITY_LEVEL",\
      "type": "in",\
      "value": ["CXO", "Vice President", "Director"]\
    }\
  ],
  "page": 1
}
```

#### Example 2: Locate Professionals with Specific Skills [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#example-2-locate-professionals-with-specific-skills "Direct link to Example 2: Locate Professionals with Specific Skills")

To find professionals skilled in Machine Learning and Data Science:

```json
{
  "filters": [\
    {\
      "filter_type": "KEYWORD",\
      "type": "in",\
      "value": ["Machine Learning"]\
    },\
    {\
      "filter_type": "CURRENT_COMPANY",\
      "type": "in",\
      "value": ["Google", "Microsoft"]\
    },\
    {\
      "filter_type": "CURRENT_TITLE",\
      "type": "not in",\
      "value": ["Software Engineer", "Data Scientist"]\
    }\
  ],
  "page": 1
}
```

#### Example 3: Search by Company and Title [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#example-3-search-by-company-and-title "Direct link to Example 3: Search by Company and Title")

To find people currently working at "Acme Corp" with the title "Marketing Manager":

```json
{
  "filters": [\
    {\
      "filter_type": "CURRENT_COMPANY",\
      "type": "in",\
      "value": ["Acme Corp"]\
    },\
    {\
      "filter_type": "CURRENT_TITLE",\
      "type": "in",\
      "value": ["Marketing Manager"]\
    }\
  ],
  "page": 1
}
```

## Response [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#response "Direct link to Response")

### Successful Response (200 OK) [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#successful-response-200-ok "Direct link to Successful Response (200 OK)")

A successful response returns a JSON object containing:

- `profiles`: An array of professional profile objects matching your filters.
- `total_display_count`: The total number of results available for your query.

#### Example Response [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#example-response "Direct link to Example Response")

```json
{
  "profiles": [\
    {\
      "name": "Fiona Carney",\
      "location": "Dublin, County Dublin, Ireland",\
      "linkedin_profile_url": "https://www.linkedin.com/in/ACwAAAOVnpoBgQE7TIY1W_J1DNcnfDcM8loYbxU",\
      "linkedin_profile_urn": "ACwAAAOVnpoBgQE7TIY1W_J1DNcnfDcM8loYbxU",\
      "flagship_profile_url": "https://www.linkedin.com/in/fionacarney",\
      "profile_picture_url": "https://media.licdn.com/dms/image/v2/D4E03AQELiK08u7SIGg/profile-displayphoto-shrink_400_400/0/1696959670867?e=1733961600&v=beta&t=2vWotWCukuZXTSCdh6xShxq6tBgvIM5qvGu7GPNWE-o",\
      "headline": "COO at Microsoft EMEA | Diversity & Inclusion | Coach & Mentor | Board Member",\
      "summary": "Currently I am COO for Microsoft EMEA...",\
      "num_of_connections": 10369,\
      "skills": [\
        "Global Operations",\
        "Team Management",\
        "Stakeholder Management",\
        // More skills...\
      ],\
      "employer": [\
        {\
          "title": "Chief Operating Officer, EMEA",\
          "company_name": "Microsoft",\
          "company_linkedin_id": "1035",\
          "start_date": "2024-05-01T00:00:00",\
          "end_date": null,\
          "location": "EMEA, Ireland",\
          "description": "Leading the regional team for Europe..."\
        },\
        // More employment history...\
      ],\
      "education_background": [\
        {\
          "degree_name": "Bachelor of Commerce (B.Comm)",\
          "institute_name": "University College Dublin",\
          "field_of_study": "Management",\
          "start_date": "1993-01-01T00:00:00",\
          "end_date": "1996-01-01T00:00:00"\
        },\
        // More education history...\
      ],\
      "current_title": "Chief Operating Officer, EMEA",\
      "current_company": "Microsoft",\
      "pronoun": "She/Her"\
      // Additional profile fields...\
    },\
    // More professional profiles...\
  ],
  "total_display_count": "78K+"
}
```

### Error Response (400 Bad Request) [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#error-response-400-bad-request "Direct link to Error Response (400 Bad Request)")

If your filters are invalid or there is an error processing your request, you will receive an error message:

```json
{
  "error": "Failed to parse filters"
}
```

## Key Things to Note [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#key-things-to-note "Direct link to Key Things to Note")

- **Pagination**: Each request returns up to 25 results. Use the `page` parameter to access additional results.
- **Combining Filters**: You can combine multiple filters to narrow down your search. Filters are combined using logical `AND` operations.
- **Valid Values**: Ensure you're using valid values for each `filter_type`. Refer to [**How to Build Filters**](https://docs.crustdata.com/docs/discover/how-to-build-filters) for a comprehensive list of filter types and acceptable values.
- **Filter Limitations**: Some filters may not support certain operations (e.g., `not in` may not be supported for all filters). Check the filter documentation for details.
- **Authentication**: A valid Bearer token is required for all requests. Ensure your token has the necessary permissions.
- **Data Privacy**: Be mindful of data privacy regulations when handling personal data.

## Additional Resources [​](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/\#additional-resources "Direct link to Additional Resources")

- **[How to Build Filters](https://docs.crustdata.com/docs/discover/how-to-build-filters)**: Detailed guide on creating filters for your queries.
- **Data Dictionary**: Comprehensive list of fields available in the `ProfessionalProfile` object, available [here](https://docs.crustdata.com/docs/dictionary/people).

```

```

- [When to Use](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#when-to-use)
- [How to Make a Request](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#how-to-make-a-request)
  - [Authentication](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#authentication)
  - [Headers](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#headers)
  - [Body Parameters](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#body-parameters)
  - [Building Filters](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#building-filters)
  - [Example Requests](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#example-requests)
- [Response](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#response)
  - [Successful Response (200 OK)](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#successful-response-200-ok)
  - [Error Response (400 Bad Request)](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#error-response-400-bad-request)
- [Key Things to Note](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#key-things-to-note)
- [Additional Resources](https://docs.crustdata.com/docs/discover/people-search-api-via-filters/#additional-resources)

---------------------------------------------------------------------------------------------------------------------------
(https://docs.crustdata.com/docs/discover/how-to-build-filters)

This is a sample of our Full API suite. To see our full offering including Watcher, advanced search, and more [Request demo now](https://crustdata.com/demo) →

On this page

The Company Search API allows filtering results using **text**, **range**, and **boolean** filters. Below is a guide on how to construct each type of filter with examples.

### Text Filter [​](https://docs.crustdata.com/docs/discover/how-to-build-filters/\#text-filter "Direct link to Text Filter")

A **text filter** is used to filter based on specific text values. Each **text filter** must contain **filter\_type**, **type** and list of **value**.

#### Valid Types: [​](https://docs.crustdata.com/docs/discover/how-to-build-filters/\#valid-types "Direct link to Valid Types:")

- `in`: To include values.
- `not in`: To exclude values. Excluding values might not be supported for every filter.

#### Example: [​](https://docs.crustdata.com/docs/discover/how-to-build-filters/\#example "Direct link to Example:")

```json
{
  "filter_type": "COMPANY_HEADCOUNT",
  "type": "in",
  "value": ["10,001+", "1,001-5,000"]
}
```

### Range Filter [​](https://docs.crustdata.com/docs/discover/how-to-build-filters/\#range-filter "Direct link to Range Filter")

A **range filter** is used to filter based on a range of values. Each filter must contain **filter\_type**, **type** and **value**. Few range filters might contain a **sub\_filter**. Ensure that you correctly pass **sub\_filter** if required.

#### sub\_filter [​](https://docs.crustdata.com/docs/discover/how-to-build-filters/\#sub_filter "Direct link to sub_filter")

The **sub\_filter** is an optional field that provides additional context for the range filter. For example, with the `DEPARTMENT_HEADCOUNT` filter, the **sub\_filter** specifies which department the filter applies to. Ensure that you correctly pass **sub\_filter** if required.

#### Valid Types: [​](https://docs.crustdata.com/docs/discover/how-to-build-filters/\#valid-types-1 "Direct link to Valid Types:")

- `between`: To specify a range of values, indicating that the value must fall within the defined minimum and maximum limits.

#### Example: [​](https://docs.crustdata.com/docs/discover/how-to-build-filters/\#example-1 "Direct link to Example:")

```json
{
  "filter_type": "ANNUAL_REVENUE",
  "type": "between",
  "value": {"min": 1, "max": 500},
  "sub_filter": "USD"
}
```

### Boolean Filter [​](https://docs.crustdata.com/docs/discover/how-to-build-filters/\#boolean-filter "Direct link to Boolean Filter")

A **boolean filter** is used to filter based on true/false values. It doesn't contain any **type** or **value**

#### Example: [​](https://docs.crustdata.com/docs/discover/how-to-build-filters/\#example-2 "Direct link to Example:")

```json
{
  "filter_type": "IN_THE_NEWS"
}
```

tip

Filters often require specific values. Only use values that are defined for each filter.

### Filters for Company Search [​](https://docs.crustdata.com/docs/discover/how-to-build-filters/\#filters-for-company-search "Direct link to Filters for Company Search")

| Filter Type | Description | Properties | Values/Sub-filters |
| --- | --- | --- | --- |
| `COMPANY_HEADCOUNT` | Specifies the size of the company based on the number of employees. | `types: [in]` | `"1-10"`, `"11-50"`, `"51-200"`, `"201-500"`, `"501-1,000"`, `"1,001-5,000"`, `"5,001-10,000"`, `"10,001+"` |
| `REGION` | Specifies the geographical region of the company. | `types: [in, not in]` | [**region\_values**](https://crustdata-docs-region-json.s3.us-east-2.amazonaws.com/updated_regions.json) |
| `INDUSTRY` | Specifies the industry of the company. | `types: [in, not in]` | [**industry\_values**](https://jsonhero.io/j/Ornox9bmhwXE) |
| `NUM_OF_FOLLOWERS` | Specifies the number of followers a company has. | `types: [in]` | `"1-50"`, `"51-100"`, `"101-1000"`, `"1001-5000"`, `"5001+"` |
| `FORTUNE` | Specifies the Fortune ranking of the company. | `types: [in]` | `"Fortune 50"`, `"Fortune 51-100"`, `"Fortune 101-250"`, `"Fortune 251-500"` |
| `ACCOUNT_ACTIVITIES` | Specifies recent account activities, such as leadership changes or funding events. | `types: [in]` | `"Senior leadership changes in last 3 months"`, `"Funding events in past 12 months"` |
| `JOB_OPPORTUNITIES` | Specifies job opportunities available at the company. | `types: [in]` | `"Hiring"` |
| `COMPANY_HEADCOUNT_GROWTH` | Specifies the growth of the company's headcount. | `allowed_without_sub_filter`, `types: [between]` | N/A |
| `ANNUAL_REVENUE` | Specifies the annual revenue of the company. | `types: [between]` | `"USD"`, `"AED"`, `"AUD"`, `"BRL"`, `"CAD"`, `"CNY"`, `"DKK"`, `"EUR"`, `"GBP"`, `"HKD"`, `"IDR"`, `"ILS"`, `"INR"`, `"JPY"`, `"NOK"`, `"NZD"`, `"RUB"`, `"SEK"`, `"SGD"`, `"THB"`, `"TRY"`, `"TWD"` |
| `DEPARTMENT_HEADCOUNT` | Specifies the headcount of specific departments within the company. | `types: [between]` | `"Accounting"`, `"Administrative"`, `"Arts and Design"`, `"Business Development"`, `"Community and Social Services"`, `"Consulting"`, `"Education"`, `"Engineering"`, `"Entrepreneurship"`, `"Finance"`, `"Healthcare Services"`, `"Human Resources"`, `"Information Technology"`, `"Legal"`, `"Marketing"`, `"Media and Communication"`, `"Military and Protective Services"`, `"Operations"`, `"Product Management"`, `"Program and Project Management"`, `"Purchasing"`, `"Quality Assurance"`, `"Real Estate"`, `"Research"`, `"Sales"`, `"Customer Success and Support"` |
| `DEPARTMENT_HEADCOUNT_GROWTH` | Specifies the growth of headcount in specific departments. | `types: [between]` | `"Accounting"`, `"Administrative"`, `"Arts and Design"`, `"Business Development"`, `"Community and Social Services"`, `"Consulting"`, `"Education"`, `"Engineering"`, `"Entrepreneurship"`, `"Finance"`, `"Healthcare Services"`, `"Human Resources"`, `"Information Technology"`, `"Legal"`, `"Marketing"`, `"Media and Communication"`, `"Military and Protective Services"`, `"Operations"`, `"Product Management"`, `"Program and Project Management"`, `"Purchasing"`, `"Quality Assurance"`, `"Real Estate"`, `"Research"`, `"Sales"`, `"Customer Success and Support"` |
| `KEYWORD` | Filters based on specific keywords related to the company. | `types: [in]` | List of strings (max length 1) |

### Filters for Person Search [​](https://docs.crustdata.com/docs/discover/how-to-build-filters/\#filters-for-person-search "Direct link to Filters for Person Search")

| Filter Type | Description | Properties | Values/Sub-filters |
| --- | --- | --- | --- |
| `CURRENT_COMPANY` | Specifies the current company of the person. | `types: [in, not in]` | List of strings |
| `CURRENT_TITLE` | Specifies the current title of the person. | `types: [in, not in]` | List of strings |
| `PAST_TITLE` | Specifies the past titles held by the person. | `types: [in, not in]` | List of strings |
| `COMPANY_HEADQUARTERS` | Specifies the headquarters of the person's company. | `types: [in, not in]` | [**region\_values**](https://crustdata-docs-region-json.s3.us-east-2.amazonaws.com/updated_regions.json) |
| `COMPANY_HEADCOUNT` | Specifies the size of the company based on the number of employees. | `types: [in]` | `"Self-employed"`, `"1-10"`, `"11-50"`, `"51-200"`, `"201-500"`, `"501-1,000"`, `"1,001-5,000"`, `"5,001-10,000"`, `"10,001+"` |
| `REGION` | Specifies the geographical region of the person. | `types: [in, not in]` | [**region\_values**](https://crustdata-docs-region-json.s3.us-east-2.amazonaws.com/updated_regions.json) |
| `INDUSTRY` | Specifies the industry of the person's company. | `types: [in, not in]` | [**industry\_values**](https://jsonhero.io/j/Ornox9bmhwXE) |
| `PROFILE_LANGUAGE` | Specifies the language of the person's profile. | `types: [in]` | `"Arabic"`, `"English"`, `"Spanish"`, `"Portuguese"`, `"Chinese"`, `"French"`, `"Italian"`, `"Russian"`, `"German"`, `"Dutch"`, `"Turkish"`, `"Tagalog"`, `"Polish"`, `"Korean"`, `"Japanese"`, `"Malay"`, `"Norwegian"`, `"Danish"`, `"Romanian"`, `"Swedish"`, `"Bahasa Indonesia"`, `"Czech"` |
| `SENIORITY_LEVEL` | Specifies the seniority level of the person. | `types: [in, not in]` | `"Owner / Partner"`, `"CXO"`, `"Vice President"`, `"Director"`, `"Experienced Manager"`, `"Entry Level Manager"`, `"Strategic"`, `"Senior"`, `"Entry Level"`, `"In Training"` |
| `YEARS_AT_CURRENT_COMPANY` | Specifies the number of years the person has been at their current company. | `types: [in]` | `"Less than 1 year"`, `"1 to 2 years"`, `"3 to 5 years"`, `"6 to 10 years"`, `"More than 10 years"` |
| `YEARS_IN_CURRENT_POSITION` | Specifies the number of years the person has been in their current position. | `types: [in]` | `"Less than 1 year"`, `"1 to 2 years"`, `"3 to 5 years"`, `"6 to 10 years"`, `"More than 10 years"` |
| `YEARS_OF_EXPERIENCE` | Specifies the total years of experience the person has. | `types: [in]` | `"Less than 1 year"`, `"1 to 2 years"`, `"3 to 5 years"`, `"6 to 10 years"`, `"More than 10 years"` |
| `FIRST_NAME` | Specifies the first name of the person. | `types: [in]` | List of strings (max length 1) |
| `LAST_NAME` | Specifies the last name of the person. | `types: [in]` | List of strings (max length 1) |
| `FUNCTION` | Specifies the function or role of the person. | `types: [in, not in]` | `"Accounting"`, `"Administrative"`, `"Arts and Design"`, `"Business Development"`, `"Community and Social Services"`, `"Consulting"`, `"Education"`, `"Engineering"`, `"Entrepreneurship"`, `"Finance"`, `"Healthcare Services"`, `"Human Resources"`, `"Information Technology"`, `"Legal"`, `"Marketing"`, `"Media and Communication"`, `"Military and Protective Services"`, `"Operations"`, `"Product Management"`, `"Program and Project Management"`, `"Purchasing"`, `"Quality Assurance"`, `"Real Estate"`, `"Research"`, `"Sales"`, `"Customer Success and Support"` |
| `PAST_COMPANY` | Specifies the past companies the person has worked for. | `types: [in, not in]` | List of strings |
| `COMPANY_TYPE` | Specifies the type of company the person works for. | `types: [in]` | `"Public Company"`, `"Privately Held"`, `"Non Profit"`, `"Educational Institution"`, `"Partnership"`, `"Self Employed"`, `"Self Owned"`, `"Government Agency"` |
| `POSTED_ON_SOCIAL_MEDIA` | Specifies if the person has posted on social media. | N/A | N/A |
| `RECENTLY_CHANGED_JOBS` | Specifies if the person has recently changed jobs. | N/A | N/A |
| `IN_THE_NEWS` | Specifies if the person has been mentioned in the news. | N/A | N/A |
| `KEYWORD` | Filters based on specific keywords related to the company. | `types: [in]` | List of strings (max length 1) |

- [Text Filter](https://docs.crustdata.com/docs/discover/how-to-build-filters/#text-filter)
- [Range Filter](https://docs.crustdata.com/docs/discover/how-to-build-filters/#range-filter)
- [Boolean Filter](https://docs.crustdata.com/docs/discover/how-to-build-filters/#boolean-filter)
- [Filters for Company Search](https://docs.crustdata.com/docs/discover/how-to-build-filters/#filters-for-company-search)
- [Filters for Person Search](https://docs.crustdata.com/docs/discover/how-to-build-filters/#filters-for-person-search)

---------------------------------------------------------------------------------------------------------------------------

(https://docs.crustdata.com/docs/discover/web-search-api)

This is a sample of our Full API suite. To see our full offering including Watcher, advanced search, and more [Request demo now](https://crustdata.com/demo) →

On this page

### [🚀 Try Now](https://docs.crustdata.com/api\#tag/web-apis/POST/screener/web-search) [​](https://docs.crustdata.com/docs/discover/web-search-api/\#--try-now- "Direct link to --try-now-")

The Web Search API allows you to perform web searches using our SERP (Search Engine Results Page) API. This endpoint returns search results including titles, URLs, snippets, and position information.

## Use Cases [​](https://docs.crustdata.com/docs/discover/web-search-api/\#use-cases "Direct link to Use Cases")

- **Competitive Intelligence**: Search for mentions of competitors or industry terms
- **Market Research**: Find companies, products, or services in specific domains
- **Lead Generation**: Discover potential customers based on search queries
- **Content Discovery**: Find relevant web content for your research

## Endpoint [​](https://docs.crustdata.com/docs/discover/web-search-api/\#endpoint "Direct link to Endpoint")

```text
POST /screener/web-search
```

## Request Parameters [​](https://docs.crustdata.com/docs/discover/web-search-api/\#request-parameters "Direct link to Request Parameters")

| Parameter | Type | Description | Required | Default |
| --- | --- | --- | --- | --- |
| `query` | string | The search query text (max 1000 characters) | Yes | - |
| `geolocation` | string | ISO 3166-1 alpha-2 country code for geolocation. Valid values: US, CA, MX, BR, AR, CL, CO, PE, VE, GB, DE, FR, IT, ES, PT, NL, BE, CH, AT, PL, SE, NO, DK, FI, IE, RU, UA, CZ, GR, TR, RO, HU, JP, CN, KR, IN, ID, TH, VN, MY, SG, PH, TW, HK, SA, AE, IL, EG, AU, NZ, ZA, NG, KE | No | - |
| `sources` | array | List of search sources to query (valid values: 'news', 'web', 'scholar-articles', 'scholar-articles-enriched', 'scholar-author') | No | All sources |
| `site` | string | Restrict search results to a specific site domain (e.g., 'example.com') | No | - |
| `startDate` | integer | Unix timestamp for the start date of search results. Must be less than `endDate` if both are provided. | No | - |
| `endDate` | integer | Unix timestamp for the end date of search results. Must be greater than `startDate` if both are provided. | No | - |
| `fetch_content` | boolean | When set to true, fetches the webpage content for all URLs returned by the search. Add as a query parameter (e.g., `/screener/web-search?fetch_content=true`) | No | false |

## Example Requests [​](https://docs.crustdata.com/docs/discover/web-search-api/\#example-requests "Direct link to Example Requests")

1\. Basic Search

### 1\. Perform a basic web search [​](https://docs.crustdata.com/docs/discover/web-search-api/\#1-perform-a-basic-web-search "Direct link to 1. Perform a basic web search")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-search \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "query": "crustdata",
    "geolocation": "US"
  }'
```

2\. Search with Geolocation

### 2\. Search with specific geolocation [​](https://docs.crustdata.com/docs/discover/web-search-api/\#2-search-with-specific-geolocation "Direct link to 2. Search with specific geolocation")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-search \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "query": "artificial intelligence startups",
    "geolocation": "US"
  }'
```

3\. Company Search

### 3\. Search for a specific company [​](https://docs.crustdata.com/docs/discover/web-search-api/\#3-search-for-a-specific-company "Direct link to 3. Search for a specific company")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-search \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "query": "OpenAI company profile",
    "geolocation": "US"
  }'
```

4\. Search News Sources Only

### 4\. Search only news sources [​](https://docs.crustdata.com/docs/discover/web-search-api/\#4-search-only-news-sources "Direct link to 4. Search only news sources")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-search \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "query": "artificial intelligence developments",
    "geolocation": "US",
    "sources": ["news"]
  }'
```

5\. Search Multiple Sources

### 5\. Search both news and web sources [​](https://docs.crustdata.com/docs/discover/web-search-api/\#5-search-both-news-and-web-sources "Direct link to 5. Search both news and web sources")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-search \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "query": "crustdata platform",
    "geolocation": "US",
    "sources": ["news", "web"]
  }'
```

6\. Search with Date Filtering

### 6\. Search with date range and site restriction [​](https://docs.crustdata.com/docs/discover/web-search-api/\#6-search-with-date-range-and-site-restriction "Direct link to 6. Search with date range and site restriction")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-search \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "query": "distributed systems",
    "geolocation": "US",
    "sources": ["web", "news"],
    "site": "example.com",
    "startDate": 1728259200,
    "endDate": 1730937600
  }'
```

7\. Search with Content Fetching

### 7\. Search with automatic content fetching for all results [​](https://docs.crustdata.com/docs/discover/web-search-api/\#7-search-with-automatic-content-fetching-for-all-results "Direct link to 7. Search with automatic content fetching for all results")

```bash
curl --request POST \
  --url 'https://api.crustdata.com/screener/web-search?fetch_content=true' \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "query": "parallel ai seed funding",
    "sources": ["news"]
  }'
```

8\. Search for GitHub Profiles

### 8\. Search for GitHub profiles using site restriction [​](https://docs.crustdata.com/docs/discover/web-search-api/\#8-search-for-github-profiles-using-site-restriction "Direct link to 8. Search for GitHub profiles using site restriction")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-search \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "site": "site:github.com",
    "query": "Tyler Lambe Github",
    "geolocation": "US"
  }'
```

This example shows how to search specifically for GitHub profiles. By using `"site": "site:github.com"`, you can restrict search results to only GitHub.com domains, which is particularly useful for:

- Finding developer profiles
- Discovering open source contributors
- Researching technical expertise
- Identifying potential technical hires

9\. Search Scholar Articles

### 9\. Search Scholar Articles [​](https://docs.crustdata.com/docs/discover/web-search-api/\#9-search-scholar-articles "Direct link to 9. Search Scholar Articles")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-search \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "query": "deep learning",
    "geolocation": "US",
    "sources": ["scholar-articles"],
    "startDate": 1672531200,
    "endDate": 1704067200
  }'
```

The response will include authors' names under the `authors` key.

To enrich each author's entry with more profile data, use the `scholar-articles-enriched` source.

10\. Search Scholar Authors

### 10\. Search Scholar Authors [​](https://docs.crustdata.com/docs/discover/web-search-api/\#10-search-scholar-authors "Direct link to 10. Search Scholar Authors")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-search \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "query": "jeff dean",
    "geolocation": "US",
    "sources": ["scholar-author"]
  }'
```

## Example Responses [​](https://docs.crustdata.com/docs/discover/web-search-api/\#example-responses "Direct link to Example Responses")

Success Response

### Successful Response (200 OK) [​](https://docs.crustdata.com/docs/discover/web-search-api/\#successful-response-200-ok "Direct link to Successful Response (200 OK)")

```json
{
  "success": true,
  "query": "crustdata",
  "sanitizedQuery": "crustdata",
  "engine": "web",
  "timestamp": 1762908151599,
  "pageTitle": "crustdata - Web Search",
  "results": [\
    {\
      "title": "Crustdata - B2B Data Platform",\
      "url": "https://www.crustdata.com/",\
      "snippet": "Crustdata provides high-quality B2B data and APIs for companies",\
      "position": 1\
    },\
    {\
      "title": "Crustdata Documentation",\
      "url": "https://docs.crustdata.com/",\
      "snippet": "Complete documentation for Crustdata APIs and services",\
      "position": 2\
    }\
  ],
  "metadata": {
    "totalResults": 9
  }
}
```

### Response Fields [​](https://docs.crustdata.com/docs/discover/web-search-api/\#response-fields "Direct link to Response Fields")

| Field | Type | Description |
| --- | --- | --- |
| `success` | boolean | Whether the search was successful |
| `query` | string | The original query string |
| `sanitizedQuery` | string | The sanitized/processed query |
| `engine` | string | The search engine used (e.g., "web") |
| `timestamp` | integer | Unix timestamp in milliseconds |
| `pageTitle` | string | The page title of the search results |
| `results` | array | Array of search result objects |
| `results[].title` | string | Title of the search result |
| `results[].url` | string | URL of the search result |
| `results[].snippet` | string | Snippet/description from the search result |
| `results[].position` | integer | Position of the result in the search |
| `metadata` | object | Additional metadata about the search |
| `metadata.totalResults` | integer | Total number of results returned |
| `contents` | array | Array of fetched webpage content (only present when `fetch_content=true`) |
| `contents[].success` | boolean | Whether the content was fetched successfully |
| `contents[].url` | string | The URL of the fetched content |
| `contents[].timestamp` | integer | Unix timestamp when content was fetched |
| `contents[].pageTitle` | string | The title of the fetched webpage |
| `contents[].content` | string | The HTML content of the webpage |

Success Response with Content Fetching

### Successful Response with `fetch_content=true` (200 OK) [​](https://docs.crustdata.com/docs/discover/web-search-api/\#successful-response-with-fetch_contenttrue-200-ok "Direct link to successful-response-with-fetch_contenttrue-200-ok")

```json
{
  "success": true,
  "query": "parallel ai seed funding",
  "sanitizedQuery": "parallel_ai_seed_funding",
  "engine": "web",
  "timestamp": 1765202418055,
  "pageTitle": "parallel ai seed funding - Web Search",
  "results": [\
    {\
      "source": "news",\
      "title": "Ex-Twitter CEO Agrawal's AI search startup Parallel raises $100 million",\
      "url": "https://www.reuters.com/business/ex-twitter-ceo-agrawals-ai-search-startup-parallel-raises-100-million-2025-11-12/",\
      "snippet": "AI startup Parallel Web Systems, founded by former Twitter CEO Parag Agrawal, has raised $100 million to build web search infrastructure for...",\
      "position": 1\
    }\
  ],
  "metadata": {
    "totalResults": 1
  },
  "contents": [\
    {\
      "success": true,\
      "url": "https://www.reuters.com/business/ex-twitter-ceo-agrawals-ai-search-startup-parallel-raises-100-million-2025-11-12/",\
      "timestamp": 1765202419,\
      "pageTitle": "reuters.com",\
      "content": "<html lang=\"en\"><head><title>reuters.com</title>...</head><body>...</body></html>"\
    }\
  ]
}
```

**Note:** When `fetch_content=true`, the response includes a `contents` array with the fetched HTML content for each URL in the search results.

Validation Error

### Validation Error Response (400 Bad Request) [​](https://docs.crustdata.com/docs/discover/web-search-api/\#validation-error-response-400-bad-request "Direct link to Validation Error Response (400 Bad Request)")

```json
{
  "query": [\
    "This field is required."\
  ]
}
```

### Common Validation Errors [​](https://docs.crustdata.com/docs/discover/web-search-api/\#common-validation-errors "Direct link to Common Validation Errors")

- Missing `query` parameter
- Empty `query` string
- Query exceeds 1000 characters
- Invalid ISO 3166-1 alpha-2 country code for geolocation
- `startDate` is greater than or equal to `endDate`
- Invalid Unix timestamp format for date parameters

Insufficient Credits

### Insufficient Credits (402 Payment Required) [​](https://docs.crustdata.com/docs/discover/web-search-api/\#insufficient-credits-402-payment-required "Direct link to Insufficient Credits (402 Payment Required)")

```json
{
  "error": "Insufficient credits. Please get in touch with the Crustdata sales team."
}
```

Service Error

### Service Error Response (500 Internal Server Error) [​](https://docs.crustdata.com/docs/discover/web-search-api/\#service-error-response-500-internal-server-error "Direct link to Service Error Response (500 Internal Server Error)")

```json
{
  "error": "Failed to connect to web search service"
}
```

### Common Errors [​](https://docs.crustdata.com/docs/discover/web-search-api/\#common-errors "Direct link to Common Errors")

- `Failed to connect to web search service` \- The search service is temporarily unavailable
- `Web search request timed out` \- The request took too long to complete
- `Failed to parse web search response` \- The response from the search service was invalid

## Rate Limits [​](https://docs.crustdata.com/docs/discover/web-search-api/\#rate-limits "Direct link to Rate Limits")

- **Rate limit**: 15 requests per minute
- This endpoint is subject to the standard credit-based rate limiting
- **Free tier**: 5 total credits
- **Professional tier**: 50 credits/month
- **Enterprise tier**: Unlimited credits

## Best Practices [​](https://docs.crustdata.com/docs/discover/web-search-api/\#best-practices "Direct link to Best Practices")

1. **Query Optimization**: Keep queries concise and specific for better results
2. **Error Handling**: Implement retry logic for temporary service errors
3. **Geolocation**: Use appropriate geolocation codes for region-specific results
4. **Result Processing**: Parse the `results` array to extract relevant information
5. **Credit Management**: Monitor your credit usage to avoid service interruptions

## Geolocation Country Codes [​](https://docs.crustdata.com/docs/discover/web-search-api/\#geolocation-country-codes "Direct link to Geolocation Country Codes")

Valid ISO 3166-1 alpha-2 country codes for the `geolocation` parameter:

**Americas:**

- `US` \- United States
- `CA` \- Canada
- `MX` \- Mexico
- `BR` \- Brazil
- `AR` \- Argentina
- `CL` \- Chile
- `CO` \- Colombia
- `PE` \- Peru
- `VE` \- Venezuela

**Europe:**

- `GB` \- United Kingdom
- `DE` \- Germany
- `FR` \- France
- `IT` \- Italy
- `ES` \- Spain
- `PT` \- Portugal
- `NL` \- Netherlands
- `BE` \- Belgium
- `CH` \- Switzerland
- `AT` \- Austria
- `PL` \- Poland
- `SE` \- Sweden
- `NO` \- Norway
- `DK` \- Denmark
- `FI` \- Finland
- `IE` \- Ireland
- `RU` \- Russia
- `UA` \- Ukraine
- `CZ` \- Czech Republic
- `GR` \- Greece
- `TR` \- Turkey
- `RO` \- Romania
- `HU` \- Hungary

**Asia-Pacific:**

- `JP` \- Japan
- `CN` \- China
- `KR` \- South Korea
- `IN` \- India
- `ID` \- Indonesia
- `TH` \- Thailand
- `VN` \- Vietnam
- `MY` \- Malaysia
- `SG` \- Singapore
- `PH` \- Philippines
- `TW` \- Taiwan
- `HK` \- Hong Kong

**Middle East:**

- `SA` \- Saudi Arabia
- `AE` \- United Arab Emirates
- `IL` \- Israel
- `EG` \- Egypt

**Oceania:**

- `AU` \- Australia
- `NZ` \- New Zealand

**Africa:**

- `ZA` \- South Africa
- `NG` \- Nigeria
- `KE` \- Kenya

## FAQ [​](https://docs.crustdata.com/docs/discover/web-search-api/\#faq "Direct link to FAQ")

**Q: What's the maximum number of results returned?**
A: The number of results varies based on the query and what's available. Typically, you'll receive 5-15 results per search.

**Q: Can I paginate through results?**
A: Currently, pagination is not supported. Each search returns a single page of results.

**Q: How long does a search take?**
A: Most searches complete within 2-5 seconds. When using `fetch_content=true`, the request may take longer as it needs to fetch the content of each URL.

**Q: What happens if the search service is down?**
A: You'll receive a 500 error with an appropriate error message. Your credits will not be deducted for failed requests.

**Q: Can I search for specific file types or domains?**
A: Yes, you can either use the `site` parameter to restrict results to a specific domain, or use standard search operators in your query (e.g., `"site:github.com"` or `"filetype:pdf"`).

**Q: How do I filter results by date?**
A: Use the `startDate` and `endDate` parameters with Unix timestamps. Both parameters are optional, but if both are provided, `startDate` must be less than `endDate`.

**Q: What date format should I use?**
A: Use Unix timestamps (seconds since epoch). For example, October 7, 2024 would be `1728259200`.

**Q: What does the `fetch_content` parameter do?**
A: When set to `true`, the API will automatically fetch the full HTML content of each webpage returned in the search results. This is useful if you need to analyze or extract information from the pages without making separate requests. The fetched content is returned in the `contents` array in the response.

**Q: Does using `fetch_content=true` consume additional credits?**
A: No, the credit cost remains **1 credit per search query** regardless of whether content fetching is enabled.

## Related APIs [​](https://docs.crustdata.com/docs/discover/web-search-api/\#related-apis "Direct link to Related APIs")

- [Web Fetch API](https://docs.crustdata.com/docs/discover/web-fetch-api) \- Fetch content of any website

- [🚀 Try Now](https://docs.crustdata.com/docs/discover/web-search-api/#--try-now-)
- [Use Cases](https://docs.crustdata.com/docs/discover/web-search-api/#use-cases)
- [Endpoint](https://docs.crustdata.com/docs/discover/web-search-api/#endpoint)
- [Request Parameters](https://docs.crustdata.com/docs/discover/web-search-api/#request-parameters)
- [Example Requests](https://docs.crustdata.com/docs/discover/web-search-api/#example-requests)
  - [1\. Perform a basic web search](https://docs.crustdata.com/docs/discover/web-search-api/#1-perform-a-basic-web-search)
  - [2\. Search with specific geolocation](https://docs.crustdata.com/docs/discover/web-search-api/#2-search-with-specific-geolocation)
  - [3\. Search for a specific company](https://docs.crustdata.com/docs/discover/web-search-api/#3-search-for-a-specific-company)
  - [4\. Search only news sources](https://docs.crustdata.com/docs/discover/web-search-api/#4-search-only-news-sources)
  - [5\. Search both news and web sources](https://docs.crustdata.com/docs/discover/web-search-api/#5-search-both-news-and-web-sources)
  - [6\. Search with date range and site restriction](https://docs.crustdata.com/docs/discover/web-search-api/#6-search-with-date-range-and-site-restriction)
  - [7\. Search with automatic content fetching for all results](https://docs.crustdata.com/docs/discover/web-search-api/#7-search-with-automatic-content-fetching-for-all-results)
  - [8\. Search for GitHub profiles using site restriction](https://docs.crustdata.com/docs/discover/web-search-api/#8-search-for-github-profiles-using-site-restriction)
  - [9\. Search Scholar Articles](https://docs.crustdata.com/docs/discover/web-search-api/#9-search-scholar-articles)
  - [10\. Search Scholar Authors](https://docs.crustdata.com/docs/discover/web-search-api/#10-search-scholar-authors)
- [Example Responses](https://docs.crustdata.com/docs/discover/web-search-api/#example-responses)
  - [Successful Response (200 OK)](https://docs.crustdata.com/docs/discover/web-search-api/#successful-response-200-ok)
  - [Response Fields](https://docs.crustdata.com/docs/discover/web-search-api/#response-fields)
  - [Successful Response with `fetch_content=true` (200 OK)](https://docs.crustdata.com/docs/discover/web-search-api/#successful-response-with-fetch_contenttrue-200-ok)
  - [Validation Error Response (400 Bad Request)](https://docs.crustdata.com/docs/discover/web-search-api/#validation-error-response-400-bad-request)
  - [Common Validation Errors](https://docs.crustdata.com/docs/discover/web-search-api/#common-validation-errors)
  - [Insufficient Credits (402 Payment Required)](https://docs.crustdata.com/docs/discover/web-search-api/#insufficient-credits-402-payment-required)
  - [Service Error Response (500 Internal Server Error)](https://docs.crustdata.com/docs/discover/web-search-api/#service-error-response-500-internal-server-error)
  - [Common Errors](https://docs.crustdata.com/docs/discover/web-search-api/#common-errors)
- [Rate Limits](https://docs.crustdata.com/docs/discover/web-search-api/#rate-limits)
- [Best Practices](https://docs.crustdata.com/docs/discover/web-search-api/#best-practices)
- [Geolocation Country Codes](https://docs.crustdata.com/docs/discover/web-search-api/#geolocation-country-codes)
- [FAQ](https://docs.crustdata.com/docs/discover/web-search-api/#faq)
- [Related APIs](https://docs.crustdata.com/docs/discover/web-search-api/#related-apis)


------------------------------------------------------------------------------------------------------------------------------------------

(https://docs.crustdata.com/docs/discover/web-fetch-api)

This is a sample of our Full API suite. To see our full offering including Watcher, advanced search, and more [Request demo now](https://crustdata.com/demo) →

On this page

### [🚀 Try Now](https://docs.crustdata.com/api\#tag/web-apis/POST/screener/web-fetch) [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#--try-now- "Direct link to --try-now-")

The Web Fetch API allows you to fetch the HTML content of webpages given their URLs. This endpoint retrieves the page title and full HTML content for up to 10 URLs in a single request.

## Use Cases [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#use-cases "Direct link to Use Cases")

- **Content Extraction**: Retrieve webpage content for analysis and processing
- **Web Scraping**: Fetch HTML from multiple pages efficiently
- **Data Collection**: Gather webpage content for research and monitoring
- **Content Monitoring**: Track changes on specific webpages over time
- **SEO Analysis**: Extract page content and metadata for optimization

## Endpoint [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#endpoint "Direct link to Endpoint")

```text
POST /screener/web-fetch
```

## Request Parameters [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#request-parameters "Direct link to Request Parameters")

| Parameter | Type | Description | Required | Default |
| --- | --- | --- | --- | --- |
| `urls` | array | Array of URLs to fetch (max 10 URLs per request) | Yes | - |

### URL Requirements [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#url-requirements "Direct link to URL Requirements")

- URLs must be properly formatted with protocol prefix (`http://` or `https://`)
- Maximum of 10 URLs per request
- Each URL should be a valid, accessible webpage

## Example Requests [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#example-requests "Direct link to Example Requests")

1\. Fetch Single URL

### 1\. Fetch content from a single webpage [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#1-fetch-content-from-a-single-webpage "Direct link to 1. Fetch content from a single webpage")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-fetch \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "urls": ["https://example.com"]
  }'
```

2\. Fetch Multiple URLs

### 2\. Fetch content from multiple webpages [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#2-fetch-content-from-multiple-webpages "Direct link to 2. Fetch content from multiple webpages")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-fetch \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "urls": [\
      "https://example.com",\
      "https://www.crustdata.com",\
      "https://docs.crustdata.com"\
    ]
  }'
```

3\. Maximum Batch Fetch (10 URLs)

### 3\. Fetch the maximum number of URLs in a single request [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#3-fetch-the-maximum-number-of-urls-in-a-single-request "Direct link to 3. Fetch the maximum number of URLs in a single request")

```bash
curl --request POST \
  --url https://api.crustdata.com/screener/web-fetch \
  --header 'Authorization: Token $authToken' \
  --header 'Content-Type: application/json' \
  --data '{
    "urls": [\
      "https://example.com",\
      "https://example.org",\
      "https://example.net",\
      "https://www.crustdata.com",\
      "https://docs.crustdata.com",\
      "https://github.com",\
      "https://stackoverflow.com",\
      "https://news.ycombinator.com",\
      "https://www.producthunt.com",\
      "https://techcrunch.com"\
    ]
  }'
```

## Example Responses [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#example-responses "Direct link to Example Responses")

Success Response

### Successful Response (200 OK) [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#successful-response-200-ok "Direct link to Successful Response (200 OK)")

```json
[\
  {\
    "success": true,\
    "url": "https://example.com",\
    "timestamp": 1765281552,\
    "pageTitle": "Example Domain",\
    "content": "<html lang=\"en\"><head><title>Example Domain</title><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><style>body{background:#eee;width:60vw;margin:15vh auto;font-family:system-ui,sans-serif}h1{font-size:1.5em}div{opacity:0.8}a:link,a:visited{color:#348}</style></head><body><div><h1>Example Domain</h1><p>This domain is for use in documentation examples without needing permission. Avoid use in operations.</p><p><a href=\"https://iana.org/domains/example\">Learn more</a></p></div>\n</body></html>"\
  }\
]
```

### Response Fields [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#response-fields "Direct link to Response Fields")

| Field | Type | Description |
| --- | --- | --- |
| `success` | boolean | Whether the fetch was successful for this URL |
| `url` | string | The URL that was fetched |
| `timestamp` | integer | Unix timestamp (seconds) when the page was fetched |
| `pageTitle` | string | The title of the webpage (from `<title>` tag) |
| `content` | string | The full HTML content of the webpage |

### Multiple URLs Response [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#multiple-urls-response "Direct link to Multiple URLs Response")

When fetching multiple URLs, the response is an array with one object per URL:

```json
[\
  {\
    "success": true,\
    "url": "https://example.com",\
    "timestamp": 1765281552,\
    "pageTitle": "Example Domain",\
    "content": "<html>...</html>"\
  },\
  {\
    "success": true,\
    "url": "https://www.crustdata.com",\
    "timestamp": 1765281553,\
    "pageTitle": "Crustdata - B2B Data Platform",\
    "content": "<html>...</html>"\
  }\
]
```

Partial Failure Response

### Partial Failure Response (200 OK) [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#partial-failure-response-200-ok "Direct link to Partial Failure Response (200 OK)")

When some URLs succeed and others fail:

```json
[\
  {\
    "success": true,\
    "url": "https://example.com",\
    "timestamp": 1765281552,\
    "pageTitle": "Example Domain",\
    "content": "<html>...</html>"\
  },\
  {\
    "success": false,\
    "url": "https://invalid-domain-that-does-not-exist.com",\
    "error": "Failed to fetch URL"\
  }\
]
```

### Common Failure Reasons [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#common-failure-reasons "Direct link to Common Failure Reasons")

- Invalid or unreachable URL
- Timeout waiting for page to load
- Network connectivity issues

Validation Error

### Validation Error Response (400 Bad Request) [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#validation-error-response-400-bad-request "Direct link to Validation Error Response (400 Bad Request)")

```json
{
  "urls": [\
    "This field is required."\
  ]
}
```

### Common Validation Errors [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#common-validation-errors "Direct link to Common Validation Errors")

- Missing `urls` parameter
- Empty `urls` array
- More than 10 URLs in the request
- Invalid URL format (missing `http://` or `https://` prefix)
- URLs is not an array

Insufficient Credits

### Insufficient Credits (402 Payment Required) [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#insufficient-credits-402-payment-required "Direct link to Insufficient Credits (402 Payment Required)")

```json
{
  "error": "Insufficient credits. Please get in touch with the Crustdata sales team."
}
```

Service Error

### Service Error Response (500 Internal Server Error) [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#service-error-response-500-internal-server-error "Direct link to Service Error Response (500 Internal Server Error)")

```json
{
  "error": "Failed to process web fetch request"
}
```

### Common Errors [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#common-errors "Direct link to Common Errors")

- `Failed to process web fetch request` \- The fetch service encountered an internal error
- `Web fetch request timed out` \- The request took too long to complete
- `Failed to connect to web fetch service` \- The service is temporarily unavailable

## Best Practices [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#best-practices "Direct link to Best Practices")

1. **URL Validation**: Always ensure URLs are properly formatted with `http://` or `https://` prefixes
2. **Batch Requests**: Group URLs together (up to 10) to minimize API calls
3. **Error Handling**: Check the `success` field for each URL in the response
4. **Content Processing**: Be prepared to handle various HTML structures and encodings
5. **Timeout Handling**: Implement retry logic for timeouts on critical pages

## Content Processing Tips [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#content-processing-tips "Direct link to Content Processing Tips")

### Extracting Text from HTML [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#extracting-text-from-html "Direct link to Extracting Text from HTML")

The `content` field contains raw HTML. You may want to:

- Parse HTML using libraries (BeautifulSoup for Python, Cheerio for Node.js)
- Extract specific elements (headings, paragraphs, links)
- Remove scripts and styles for text-only content
- Handle special characters and encoding properly

### Common Use Cases [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#common-use-cases "Direct link to Common Use Cases")

- **Metadata Extraction**: Parse `<meta>` tags for SEO data
- **Link Discovery**: Extract all `<a>` tags for crawling
- **Content Analysis**: Process text content for NLP tasks
- **Change Detection**: Compare content over time to detect updates

## FAQ [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#faq "Direct link to FAQ")

**Q: What's the maximum number of URLs I can fetch in one request?**
A: You can fetch up to 10 URLs per request.

**Q: How long does it take to fetch a page?**
A: Most pages are fetched within 2-5 seconds. Complex pages with lots of JavaScript may take longer.

**Q: Do I need to include the protocol in URLs?**
A: Yes, all URLs must start with `http://` or `https://`.

**Q: What happens if one URL fails in a batch request?**
A: The successful URLs will return their content, and failed URLs will have `"success": false` with an error message. You still pay credits for successful fetches.

**Q: Will I be charged for failed fetches?**
A: This depends on the failure type. Network errors and invalid URLs typically don't consume credits, but rate limits and timeouts may.

**Q: Can I fetch content from password-protected pages?**
A: No, this API fetches publicly accessible pages only. Authentication is not supported.

**Q: What's the maximum page size that can be fetched?**
A: There are reasonable limits to prevent abuse, but typical webpages (up to several MB) should work fine.

**Q: How do I handle relative URLs in the fetched content?**
A: You'll need to resolve relative URLs yourself using the base URL from the `url` field in the response.

**Q: Can I specify custom headers or user agents?**
A: Custom headers are not currently supported. The API uses a standard user agent.

## Related APIs [​](https://docs.crustdata.com/docs/discover/web-fetch-api/\#related-apis "Direct link to Related APIs")

- [Web Search API](https://docs.crustdata.com/docs/discover/web-search-api) \- Search the web using our search engine

- [🚀 Try Now](https://docs.crustdata.com/docs/discover/web-fetch-api/#--try-now-)
- [Use Cases](https://docs.crustdata.com/docs/discover/web-fetch-api/#use-cases)
- [Endpoint](https://docs.crustdata.com/docs/discover/web-fetch-api/#endpoint)
- [Request Parameters](https://docs.crustdata.com/docs/discover/web-fetch-api/#request-parameters)
  - [URL Requirements](https://docs.crustdata.com/docs/discover/web-fetch-api/#url-requirements)
- [Example Requests](https://docs.crustdata.com/docs/discover/web-fetch-api/#example-requests)
  - [1\. Fetch content from a single webpage](https://docs.crustdata.com/docs/discover/web-fetch-api/#1-fetch-content-from-a-single-webpage)
  - [2\. Fetch content from multiple webpages](https://docs.crustdata.com/docs/discover/web-fetch-api/#2-fetch-content-from-multiple-webpages)
  - [3\. Fetch the maximum number of URLs in a single request](https://docs.crustdata.com/docs/discover/web-fetch-api/#3-fetch-the-maximum-number-of-urls-in-a-single-request)
- [Example Responses](https://docs.crustdata.com/docs/discover/web-fetch-api/#example-responses)
  - [Successful Response (200 OK)](https://docs.crustdata.com/docs/discover/web-fetch-api/#successful-response-200-ok)
  - [Response Fields](https://docs.crustdata.com/docs/discover/web-fetch-api/#response-fields)
  - [Multiple URLs Response](https://docs.crustdata.com/docs/discover/web-fetch-api/#multiple-urls-response)
  - [Partial Failure Response (200 OK)](https://docs.crustdata.com/docs/discover/web-fetch-api/#partial-failure-response-200-ok)
  - [Common Failure Reasons](https://docs.crustdata.com/docs/discover/web-fetch-api/#common-failure-reasons)
  - [Validation Error Response (400 Bad Request)](https://docs.crustdata.com/docs/discover/web-fetch-api/#validation-error-response-400-bad-request)
  - [Common Validation Errors](https://docs.crustdata.com/docs/discover/web-fetch-api/#common-validation-errors)
  - [Insufficient Credits (402 Payment Required)](https://docs.crustdata.com/docs/discover/web-fetch-api/#insufficient-credits-402-payment-required)
  - [Service Error Response (500 Internal Server Error)](https://docs.crustdata.com/docs/discover/web-fetch-api/#service-error-response-500-internal-server-error)
  - [Common Errors](https://docs.crustdata.com/docs/discover/web-fetch-api/#common-errors)
- [Best Practices](https://docs.crustdata.com/docs/discover/web-fetch-api/#best-practices)
- [Content Processing Tips](https://docs.crustdata.com/docs/discover/web-fetch-api/#content-processing-tips)
  - [Extracting Text from HTML](https://docs.crustdata.com/docs/discover/web-fetch-api/#extracting-text-from-html)
  - [Common Use Cases](https://docs.crustdata.com/docs/discover/web-fetch-api/#common-use-cases)
- [FAQ](https://docs.crustdata.com/docs/discover/web-fetch-api/#faq)
- [Related APIs](https://docs.crustdata.com/docs/discover/web-fetch-api/#related-apis)
------------------------------------------------------------------------------------------------------------------------------------------

(https://docs.crustdata.com/docs/dictionary/company)

This is a sample of our Full API suite. To see our full offering including Watcher, advanced search, and more [Request demo now](https://crustdata.com/demo) →

On this page

## Firmographics [​](https://docs.crustdata.com/docs/dictionary/company/\#firmographics "Direct link to Firmographics")

| Column | Description | Time series available |
| --- | --- | --- |
| company\_name | Name of the company |  |
| last\_updated\_date | The timestamp when this information was last updated |  |
| hq\_country | The country where the company's headquarters is located |  |
| largest\_headcount\_country | The country with the most employees of the company |  |
| last\_funding\_round\_type | The type of the company's last funding round |  |
| company\_website | The company's official website URL |  |
| company\_website\_domain | The domain of the company's website |  |
| valuation\_usd | The current valuation of the company in USD |  |
| valuation\_date | The date when the current valuation was determined |  |
| categories | The categories of the company |  |
| industries | The industries in which the company operates |  |
| investors | The investors in the company |  |
| total\_investment\_usd | The total amount of investment the company has received | Yes |
| markets | The markets in which the company operates. Eg: Private/NSE/NASDAQ |  |
| days\_since\_last\_fundraise | The number of days since the company's last fundraising round |  |
| profile\_url | The URL of the company's profile |  |
| acquisition\_status | The current acquisition status of the company |  |
| year\_founded | The year the company was founded |  |
| technology\_domains | The technology domains in which the company operates |  |
| twitter\_handle | Twitter handle of the company |  |
| company\_id | ID of the company |  |
| company\_description | Description about the company |  |

## Founder background [​](https://docs.crustdata.com/docs/dictionary/company/\#founder-background "Direct link to Founder background")

| **Column Name** | **Description** |
| --- | --- |
| founder\_names\_and\_profile\_urls | Names and profile URLs of the company's founders and decision makers (CxO and VP/Head of Sales/Marketing/Engineering/Product) |
| founders\_location | geographical location(s) of the company's and decision makers (CxO and VP/Head of Sales/Marketing/Engineering/Product) |
| founders\_education\_institute | educational institutions attended by the company's founders and decision makers (CxO and VP/Head of Sales/Marketing/Engineering/Product) |
| founders\_degree\_name | degree(s) held by the company's founders and decision makers (CxO and VP/Head of Sales/Marketing/Engineering/Product) |
| founders\_previous\_company | previous company(ies) where the company's founders and decision makers (CxO and VP/Head of Sales/Marketing/Engineering/Product) have worked before |
| founders\_previous\_title | previous job title(s) held by the company's founders and decision makers (CxO and VP/Head of Sales/Marketing/Engineering/Product) |
| founders\_email | business email of founders |

## Revenue [​](https://docs.crustdata.com/docs/dictionary/company/\#revenue "Direct link to Revenue")

| **Column Name** | **Description** |
| --- | --- |
| estimated\_revenue\_lower\_bound\_usd | Estimated revenue in USD lower limit |
| estimated\_revenue\_higher\_bound\_usd | Estimated revenue in USD higher limit |

## Employee Headcount [​](https://docs.crustdata.com/docs/dictionary/company/\#employee-headcount "Direct link to Employee Headcount")

| **Column Name** | **Description** | **Time Series Available** |
| --- | --- | --- |
| headcount | The total number of employees at the company | Yes |
| followers | The total number of followers of the company's profile | Yes |
| headcount\_engineering | The total number of engineering employees at the company | Yes |
| headcount\_sales | The total number of sales employees at the company | Yes |
| headcount\_operations | The total number of operations employees at the company | Yes |
| headcount\_human\_resource | The total number of human resources employees at the company | Yes |
| headcount\_india | The total number of employees based in India at the company | Yes |
| headcount\_usa | The total number of employees based in USA at the company | Yes |
| headcount\_engineering\_pct | The percentage of employees that are in engineering roles | Yes |
| headcount\_sales\_pct | The percentage of employees that are in sales roles | Yes |
| headcount\_operations\_pct | The percentage of employees that are in operations roles | Yes |
| headcount\_human\_resource\_pct | The percentage of employees that are in human resources roles | Yes |
| headcount\_india\_pct | The percentage of employees that are based in India |  |
| headcount\_usa\_pct | The percentage of employees that are based in USA |  |
| headcount\_mom\_pct | The month-over-month percentage change in headcount |  |
| headcount\_qoq\_pct | The quarter-over-quarter percentage change in headcount |  |
| headcount\_yoy\_pct | The year-over-year percentage change in headcount |  |
| headcount\_mom\_absolute | The month-over-month absolute change in headcount |  |
| headcount\_qoq\_absolute | The quarter-over-quarter absolute change in headcount |  |
| headcount\_yoy\_absolute | The year-over-year absolute change in headcount |  |
| followers\_mom\_pct | The month-over-month percentage change in the number of followers |  |
| followers\_qoq\_pct | The quarter-over-quarter percentage change in the number of followers |  |
| followers\_yoy\_pct | The year-over-year percentage change in the number of followers |  |
| headcount\_sales\_six\_months\_growth\_pct | The six months growth percentage in Sales headcount |  |
| headcount\_sales\_yoy\_growth\_pct | The one year growth percentage in Sales headcount |  |
| headcount\_operations\_six\_months\_growth\_pct | The six months growth percentage in Sales headcount |  |
| headcount\_operations\_yoy\_growth\_pct | The one year growth percentage in Operations headcount |  |
| headcount\_quality\_assurance\_six\_months\_growth\_pct | The six months growth percentage in Quality Assurance headcount |  |
| headcount\_quality\_assurance\_yoy\_growth\_pct | The one year growth percentage in Quality Assurance headcount |  |
| headcount\_usa\_six\_months\_growth\_pct | The six months growth percentage in US headcount |  |
| headcount\_usa\_yoy\_growth\_pct | The one year growth percentage in US headcount |  |
| headcount\_india\_six\_months\_growth\_pct | The six months growth percentage in US headcount |  |
| headcount\_india\_yoy\_growth\_pct | The one year growth percentage in US headcount |  |
| headcount\_mexico\_six\_months\_growth\_pct | The six months growth percentage in US headcount |  |
| headcount\_mexico\_yoy\_growth\_pct | The one year growth percentage in US headcount |  |

## Employee Skills [​](https://docs.crustdata.com/docs/dictionary/company/\#employee-skills "Direct link to Employee Skills")

| Column Name | Description | Time Series Available |
| --- | --- | --- |
| all\_employee\_skill\_names | All skill names of employees at the company |  |
| all\_employee\_skill\_count | Count of each skill among employees at the company | Yes |
| employee\_skills\_0\_to\_10\_pct | Percentage of employees with 0-10% proficiency in skills |  |
| employee\_skills\_11\_to\_30\_pct | Percentage of employees with 11-30% proficiency in skills |  |
| employee\_skills\_31\_to\_50\_pct | Percentage of employees with 31-50% proficiency in skills |  |
| employee\_skills\_51\_to\_70\_pct | Percentage of employees with 51-70% proficiency in skills |  |
| employee\_skills\_71\_to\_100\_pct | Percentage of employees with 71-100% proficiency in skills |  |

## Employee Review and Rating [​](https://docs.crustdata.com/docs/dictionary/company/\#employee-review-and-rating "Direct link to Employee Review and Rating")

| **Column Name** | **Description** | Time series available |
| --- | --- | --- |
| overall\_rating | The company's overall rating | Yes |
| culture\_rating | The company's culture rating | Yes |
| diversity\_rating | The company's diversity rating | Yes |
| work\_life\_balance\_rating | The company's work-life balance rating | Yes |
| senior\_management\_rating | The company's senior management rating | Yes |
| compensation\_rating | The company's compensation rating | Yes |
| career\_opportunities\_rating | The company's career opportunities rating | Yes |
| recommend\_to\_friend\_pct | The percentage of reviewers who would recommend the company to a friend | Yes |
| ceo\_approval\_pct | The percentage of reviewers who approve of the CEO | Yes |
| business\_outlook\_pct | The percentage of reviewers who have a positive business outlook for the company | Yes |
| review\_count | The number of reviews of the company | Yes |
| ceo\_approval\_mom\_pct | The month-over-month percentage change in CEO approval rating |  |
| ceo\_approval\_qoq\_pct | The quarter-over-quarter percentage change in CEO approval rating |  |
| ceo\_approval\_mom\_pct | The year-over-year percentage change in CEO approval rating |  |
| review\_count\_mom\_pct | The month-over-month percentage change in the number of reviews |  |
| review\_count\_qoq\_pct | The quarter-over-quarter percentage change in the number of reviews |  |
| review\_count\_yoy\_pct | The year-over-year percentage change in the number of reviews |  |

## Product Reviews [​](https://docs.crustdata.com/docs/dictionary/company/\#product-reviews "Direct link to Product Reviews")

| **Column Name** | **Description** | Time Series Available |
| --- | --- | --- |
| review\_count | The number of reviews of the company | Yes |
| average\_rating | The company's average rating | Yes |
| review\_count\_mom\_pct | The month-over-month percentage change in the number of reviews |  |
| review\_count\_qoq\_pct | The quarter-over-quarter percentage change in the number of reviews |  |
| review\_count\_yoy\_pct | The year-over-year percentage change in the number of reviews |  |

## Web Traffic [​](https://docs.crustdata.com/docs/dictionary/company/\#web-traffic "Direct link to Web Traffic")

| **Column Name** | **Description** | Time series available |
| --- | --- | --- |
| monthly\_visitors | The number of monthly visitors to the company's site | Yes |
| monthly\_visitor\_mom\_pct | The month-over-month percentage change in the number of monthly visitors to the company's site |  |
| traffic\_source\_social\_pct | The percentage of the company's site traffic that comes from social media |  |
| traffic\_source\_search\_pct | The percentage of the company's site traffic that comes from search engines |  |
| traffic\_source\_direct\_pct | The percentage of the company's site traffic that comes directly |  |
| traffic\_source\_paid\_referral\_pct | The percentage of the company's site traffic that comes from paid referrals |  |
| traffic\_source\_referral\_pct | The percentage of the company's site traffic that comes from non-paid referrals |  |

## Job Listing Growth By Function [​](https://docs.crustdata.com/docs/dictionary/company/\#job-listing-growth-by-function "Direct link to Job Listing Growth By Function")

| **Column Name** | **Description** |
| --- | --- |
| job\_openings\_accounting\_qoq\_pct | Quarterly growth percentage of job openings in accounting |
| job\_openings\_accounting\_six\_months\_growth\_pct | Six months growth percentage of job openings in accounting |
| job\_openings\_art\_and\_design\_qoq\_pct | Quarterly growth percentage of job openings in art and design |
| job\_openings\_art\_and\_design\_six\_months\_growth\_pct | Six months growth percentage of job openings in art and design |
| job\_openings\_business\_development\_qoq\_pct | Quarterly growth percentage of job openings in business development |
| job\_openings\_business\_development\_six\_months\_growth\_pct | Six months growth percentage of job openings in business development |
| job\_openings\_engineering\_qoq\_pct | Quarterly growth percentage of job openings in engineering |
| job\_openings\_engineering\_six\_months\_growth\_pct | Six months growth percentage of job openings in engineering |
| job\_openings\_finance\_qoq\_pct | Quarterly growth percentage of job openings in finance |
| job\_openings\_finance\_six\_months\_growth\_pct | Six months growth percentage of job openings in finance |
| job\_openings\_human\_resource\_qoq\_pct | Quarterly growth percentage of job openings in human resources |
| job\_openings\_human\_resource\_six\_months\_growth\_pct | Six months growth percentage of job openings in human resources |
| job\_openings\_information\_technology\_qoq\_pct | Quarterly growth percentage of job openings in information technology |
| job\_openings\_information\_technology\_six\_months\_growth\_pct | Six months growth percentage of job openings in information technology |
| job\_openings\_marketing\_qoq\_pct | Quarterly growth percentage of job openings in marketing |
| job\_openings\_marketing\_six\_months\_growth\_pct | Six months growth percentage of job openings in marketing |
| job\_openings\_media\_and\_communication\_qoq\_pct | Quarterly growth percentage of job openings in media and communication |
| job\_openings\_media\_and\_communication\_six\_months\_growth\_pct | Six months growth percentage of job openings in media and communication |
| job\_openings\_operations\_qoq\_pct | Quarterly growth percentage of job openings in operations |
| job\_openings\_operations\_six\_months\_growth\_pct | Six months growth percentage of job openings in operations |
| job\_openings\_research\_qoq\_pct | Quarterly growth percentage of job openings in research |
| job\_openings\_research\_six\_months\_growth\_pct | Six months growth percentage of job openings in research |
| job\_openings\_sales\_qoq\_pct | Quarterly growth percentage of job openings in sales |
| job\_openings\_sales\_six\_months\_growth\_pct | Six months growth percentage of job openings in sales |
| job\_openings\_product\_management\_qoq\_pct | Quarterly growth percentage of job openings in product management |
| job\_openings\_product\_management\_six\_months\_growth\_pct | Six months growth percentage of job openings in product management |
| job\_openings\_overall\_qoq\_pct | Quarterly growth percentage of overall job openings |
| job\_openings\_overall\_six\_months\_growth\_pct | Six months growth percentage of overall job openings |

## Total Job Listings [​](https://docs.crustdata.com/docs/dictionary/company/\#total-job-listings "Direct link to Total Job Listings")

| **Column Name** | **Description** |
| --- | --- |
| job\_openings\_title | Current job opening titles at the company |
| job\_openings\_count | The total count of current job openings at the company |
| job\_openings\_count\_mom\_pct | The percentage change in the number of job openings at the company on a month-over-month basis |
| job\_openings\_count\_qoq\_pct | The percentage change in the number of job openings at the company on a quarter-over-quarter basis |
| job\_openings\_count\_yoy\_pct | The percentage change in the number of job openings at the company on a year-over-year basis |

## Ads [​](https://docs.crustdata.com/docs/dictionary/company/\#ads "Direct link to Ads")

| **Column Name** | **Description** |
| --- | --- |
| meta\_total\_ads | Total Ads during the lifetime of the company |
| meta\_active\_ads | Currently active Ads by the company |
| meta\_ad\_url | URL of company's page on Meta Ads Library |

## SEO and Search Engine Ranking [​](https://docs.crustdata.com/docs/dictionary/company/\#seo-and-search-engine-ranking "Direct link to SEO and Search Engine Ranking")

| **Column Name** | **Description** |
| --- | --- |
| average\_organic\_rank | Average rank of company domain on keywords for which it ranks in top 100 results |
| monthly\_paid\_clicks | Estimated number of clicks on website from Google Ads |
| monthly\_organic\_clicks | Estimated number of clicks on website from organic search results |
| average\_ad\_rank | Average position of all the company domain's ad |
| total\_organic\_results | Number of keywords for which the company domain appears in organic search result |
| monthly\_google\_ads\_budget | Monthly budget in USD of google ads campaigns |
| monthly\_organic\_value | A rollup of all of company domain's organic keywords and their collective value that their clicks bring in. In USD |
| ​ |  |
| total\_ads\_purchased | Total number of keywords on which company's domain has advertised on. |
| lost\_ranks | Number of keywords on which company's domain dropped its rank this month in search result while still being in top 100 |
| gained\_ranks | Number of keywords on which company's domain improved its rank this month in search result while still being in top 100 |
| newly\_ranked | Number of keywords on which atleast one of the company's domain's page started ranking in top 100 for the first time this month |
| paid\_competitors | Domains that are competing for the same paid keywords/clicks |
| organic\_competitors | Domains that are competing for the same organic keywords |
|  |  |
|  |  |
|  |  |
|  |  |

## Search Engine Impression [​](https://docs.crustdata.com/docs/dictionary/company/\#search-engine-impression "Direct link to Search Engine Impression")

| Column Name | Description | Time Series Available |
| --- | --- | --- |
| num\_of\_impressions | Number of times company is searched on Google | Yes |
| num\_of\_impressions\_mom\_growth | Monthly growth of number of times company is searched on Google |  |
| num\_of\_impressions\_qoq\_growth | Quarterly growth of number of times company is searched on Google |  |
| num\_of\_impressions\_yoy\_growth | Yearly growth of number of times company is searched on Google |  |

## Twitter Followers [​](https://docs.crustdata.com/docs/dictionary/company/\#twitter-followers "Direct link to Twitter Followers")

| Column Name | Description | Time Series Available |
| --- | --- | --- |
| followers | Number of followers on company's Twitter handle | Yes |
| followers\_mom\_growth | Monthly growth of Twitter followers |  |
| followers\_qoq\_growth | Quarterly growth of Twitter followers |  |
| followers\_yoy\_growth | Yearly growth of Twitter followers |  |
| founder\_handles | Twitter handles of founders |  |
|  |  |  |

## Twitter Posts [​](https://docs.crustdata.com/docs/dictionary/company/\#twitter-posts "Direct link to Twitter Posts")

| Column Name | Description | Time Series Available |
| --- | --- | --- |
| post\_content | Content of the post on Twitter by the Company |  |
| date\_posted | Date of the Twitter post | Yes |
| likes | Number of likes of the post | Yes |
| retweets | Number of retweets of the post | Yes |
| comments | Number of comments on the post | Yes |

## Social Media Posts [​](https://docs.crustdata.com/docs/dictionary/company/\#social-media-posts "Direct link to Social Media Posts")

| Column Name | Description | Time Series Available |
| --- | --- | --- |
| post\_content | Content of the post on social media by the Company |  |
| date\_posted | Date of the social media post | Yes |
| likes | Number of likes of the post | Yes |
| reposts | Number of reposts of the post | Yes |
| comments | Number of comments on the post | Yes |
| reactors | List of full person/company profile of the entity reacting to the post. Each profile covers these full details of the reactor along with their work history [see here](https://docs.crustdata.com/docs/dictionary/people#reactor). |  |

## News Articles [​](https://docs.crustdata.com/docs/dictionary/company/\#news-articles "Direct link to News Articles")

| Column Name | Description | Time Series Available |
| --- | --- | --- |
| title | Title of article |  |
| article\_link | Website link of the article |  |
| publisher\_name | Name of the news publisher |  |
| date\_published | Date the article was first published by the news publisher |  |
| one\_line\_description | One line description of the content of the article |  |

## Form D Filings [​](https://docs.crustdata.com/docs/dictionary/company/\#form-d-filings "Direct link to Form D Filings")

| Column Name | Description | Time Series Available |
| --- | --- | --- |
| total\_amount | Total offering amount in USD | Yes |
| date\_filed | Date FORM D was filed |  |
| date\_of\_first\_sale | Date of sale of the security |  |
| accession\_no | SEC Accession No |  |
| file\_no | SEC File No |  |

- [Firmographics](https://docs.crustdata.com/docs/dictionary/company/#firmographics)
- [Founder background](https://docs.crustdata.com/docs/dictionary/company/#founder-background)
- [Revenue](https://docs.crustdata.com/docs/dictionary/company/#revenue)
- [Employee Headcount](https://docs.crustdata.com/docs/dictionary/company/#employee-headcount)
- [Employee Skills](https://docs.crustdata.com/docs/dictionary/company/#employee-skills)
- [Employee Review and Rating](https://docs.crustdata.com/docs/dictionary/company/#employee-review-and-rating)
- [Product Reviews](https://docs.crustdata.com/docs/dictionary/company/#product-reviews)
- [Web Traffic](https://docs.crustdata.com/docs/dictionary/company/#web-traffic)
- [Job Listing Growth By Function](https://docs.crustdata.com/docs/dictionary/company/#job-listing-growth-by-function)
- [Total Job Listings](https://docs.crustdata.com/docs/dictionary/company/#total-job-listings)
- [Ads](https://docs.crustdata.com/docs/dictionary/company/#ads)
- [SEO and Search Engine Ranking](https://docs.crustdata.com/docs/dictionary/company/#seo-and-search-engine-ranking)
- [Search Engine Impression](https://docs.crustdata.com/docs/dictionary/company/#search-engine-impression)
- [Twitter Followers](https://docs.crustdata.com/docs/dictionary/company/#twitter-followers)
- [Twitter Posts](https://docs.crustdata.com/docs/dictionary/company/#twitter-posts)
- [Social Media Posts](https://docs.crustdata.com/docs/dictionary/company/#social-media-posts)
- [News Articles](https://docs.crustdata.com/docs/dictionary/company/#news-articles)
- [Form D Filings](https://docs.crustdata.com/docs/dictionary/company/#form-d-filings)

------------------------------------------------------------------------------------------------------------------------------------------
(https://docs.crustdata.com/docs/dictionary/people)

This is a sample of our Full API suite. To see our full offering including Watcher, advanced search, and more [Request demo now](https://crustdata.com/demo) →

On this page

# People

## Profile and Background [​](https://docs.crustdata.com/docs/dictionary/people/\#profile-and-background "Direct link to Profile and Background")

| Column Name | Description | Time Series Available |
| --- | --- | --- |
| linkedin\_profile\_url | Profile url in readable format. Example: `https://www.linkedin.com/in/jon-doe` |  |
| name | Name of the person |  |
| email | Email of the person |  |
| title | Title of the person at the current job |  |
| headline | Headline of the person on their profile |  |
| summary | Summary of the person on their profile |  |
| num\_of\_connections | Number of connections the person has on their profile |  |
| skills | All the skills the person has listed on their profile |  |
| twitter\_handle | Twitter handle shared by the person on their profile |  |
| languages | The languages the person speaks as listed on their profile |  |
| all\_employers | List of all employers the person has worked for |  |
| all\_employers\_company\_id | Company IDs corresponding to each employer |  |
| all\_titles | List of all job titles the person has held |  |
| all\_schools | List of all schools the person attended |  |
| all\_degrees | List of all degrees obtained by the person |  |

# Post and Reactor Information

## Post [​](https://docs.crustdata.com/docs/dictionary/people/\#post "Direct link to Post")

| Field | Type | Description |
| --- | --- | --- |
| backend\_urn | string | Unique identifier for the activity |
| share\_urn | string | Unique identifier for the share |
| share\_url | string | URL of the shared post |
| text | string | Content of the post |
| actor\_name | string | Name of the post author |
| date\_posted | string | Date when the post was published (YYYY-MM-DD) |
| total\_reactions | integer | Total number of reactions on the post |
| total\_comments | integer | Total number of comments on the post |
| reactions\_by\_type | object | Breakdown of reactions by type |
| num\_shares | integer | Number of times the post was shared |

## Reactor [​](https://docs.crustdata.com/docs/dictionary/people/\#reactor "Direct link to Reactor")

| Field | Type | Description |
| --- | --- | --- |
| name | string | Name of the person who reacted |
| linkedin\_profile\_url | string | URL of the reactor's profile |
| reaction\_type | string | Type of reaction (e.g., LIKE, EMPATHY) |
| profile\_image\_url | string | URL of the reactor's profile image |
| title | string | Professional title of the reactor |
| additional\_info | string | Additional information about the connection |
| location | string | Location of the reactor |
| default\_position\_title | string | Current job title |
| default\_position\_is\_decision\_maker | boolean | Indicates if the person is a decision maker |
| flagship\_profile\_url | string | Another URL format for the profile |
| profile\_picture\_url | string | URL of the full-size profile picture |
| headline | string | Professional headline |
| summary | string | Professional summary (can be null) |
| num\_of\_connections | integer | Number of connections |
| related\_colleague\_company\_id | integer | ID of a related company |
| skills | array | List of professional skills |

## Employment History [​](https://docs.crustdata.com/docs/dictionary/people/\#employment-history "Direct link to Employment History")

| Field | Type | Description |
| --- | --- | --- |
| title | string | Job title |
| company\_name | string | Name of the employer |
| start\_date | string | Start date of employment (ISO 8601 format) |
| end\_date | string | End date of employment (ISO 8601 format, can be null) |
| description | string | Job description (can be null) |
| location | string | Job location |
| rich\_media | array | Additional media related to the job (empty in this example) |

## Education [​](https://docs.crustdata.com/docs/dictionary/people/\#education "Direct link to Education")

| Field | Type | Description |
| --- | --- | --- |
| degree\_name | string | Name of the degree obtained |
| institute\_name | string | Name of the educational institution |
| field\_of\_study | string | Area of study |
| start\_date | string | Start date of education (ISO 8601 format) |
| end\_date | string | End date of education (ISO 8601 format) |

## Additional Information [​](https://docs.crustdata.com/docs/dictionary/people/\#additional-information "Direct link to Additional Information")

| Field | Type | Description |
| --- | --- | --- |
| emails | array | List of email addresses |
| websites | array | List of websites (empty in this example) |
| twitter\_handle | string | Twitter handle (null in this example) |
| languages | array | List of languages spoken (empty in this example) |
| pronoun | string | Preferred pronoun (null in this example) |
| current\_title | string | Current job title |

- [Profile and Background](https://docs.crustdata.com/docs/dictionary/people/#profile-and-background)
- [Post](https://docs.crustdata.com/docs/dictionary/people/#post)
- [Reactor](https://docs.crustdata.com/docs/dictionary/people/#reactor)
- [Employment History](https://docs.crustdata.com/docs/dictionary/people/#employment-history)
- [Education](https://docs.crustdata.com/docs/dictionary/people/#education)
- [Additional Information](https://docs.crustdata.com/docs/dictionary/people/#additional-information)


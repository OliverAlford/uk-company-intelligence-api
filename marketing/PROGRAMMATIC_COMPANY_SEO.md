# Programmatic `/company/{n}` SEO policy

**Dept:** Marketing · **Status:** Draft policy (Engineering already serves HTML company pages)

## Allow
- Indexable only if response is 200 and company exists  
- Unique title: `{name} ({number}) — UK Company Intelligence`  
- Canonical path `/company/{number}`  
- Noindex when 404 / errors  

## Disallow
- Thin doorway pages for every possible number without content  
- Scraping private data into pages  
- Claiming credit scores on company pages  

## Next Engineering (Auto)
- Confirm `noindex` on 404 company HTML  
- Add self-canonical link tags if missing  

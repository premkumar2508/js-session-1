// There is no `export` here if it's only meant for this file, 
// OR we export it but DO NOT re-export it in index.ts.
export function formatApiUrl(endpoint: string) {
  return `https://api.example.com${endpoint}`;
}
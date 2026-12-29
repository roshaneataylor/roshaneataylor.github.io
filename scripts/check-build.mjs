import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('dist');
const entries=await readdir(root,{recursive:true});
const pages=entries.filter(p=>p.endsWith('.html'));
assert.equal(pages.length,7,'Expected exactly seven portfolio pages');
assert(!entries.some(p=>p.toLowerCase().endsWith('.pdf')||p.startsWith('cv/')),'Private résumé must not be shipped');
for (const file of pages) {
  const html=await readFile(join(root,file),'utf8');
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,file+' must have one h1');
  assert(html.includes('<title>'),file+' missing title');
  assert(html.includes('name="description"'),file+' missing description');
  assert(html.includes('rel="canonical"'),file+' missing canonical');
  for(const m of html.matchAll(/href="(\/[^"]*)"/g)){
    const target=m[1].endsWith('/')?m[1]+'index.html':m[1];
    await stat(join(root,target));
  }
}
await stat(join(root,'sitemap.xml'));
await stat(join(root,'robots.txt'));
console.log('Static checks passed for '+pages.length+' HTML pages.');

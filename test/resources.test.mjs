import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
test('directory is complete and consistent',async()=>{const [raw,readme]=await Promise.all([read('resources.json'),read('README.md')]);const data=JSON.parse(raw);assert.equal(data.project,'awesome-haskell');assert.ok(data.resources.length>=4);const urls=data.resources.map(x=>x.url);assert.equal(new Set(urls).size,urls.length);for(const r of data.resources){assert.match(r.url,/^https:\/\//);assert.ok(r.title.length>=3);assert.ok(r.note.endsWith('.'));assert.match(r.reviewed,/^\d{4}-\d{2}-\d{2}$/);assert.ok(readme.includes(r.url));}for(const h of ['## Practical exercise','## Limitations','## Contributing and security'])assert.ok(readme.includes(h));for(const f of ['LICENSE','CONTRIBUTING.md','SECURITY.md','CODE_OF_CONDUCT.md'])assert.ok((await read(f)).trim().length>100);});

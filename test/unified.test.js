import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import worker from '../src/worker.js'
const line='trojan://demo@host.example:443?alpn=h2,http%2F1.1#demo'
const get=(t,env,ctx)=>worker.fetch(new Request('https://test.example/?token=guest&target='+t),{TOKEN:'admin',GUESTTOKEN:'guest',...env},ctx)
test('cache only on transient failure, no revival after removal or revocation',async t=>{
 const map=new Map(),jobs=[]
 const env={KV:{get:async k=>map.get(k),put:async(k,v)=>map.set(k,v)},LINK:'https://src.example/sub'}
 let code=200
 t.mock.method(globalThis,'fetch',async()=>new Response(line,{status:code}))
 assert.equal((await get('raw',env,{waitUntil:p=>jobs.push(p)})).status,200)
 await Promise.all(jobs)
 code=503
 assert.equal((await get('raw',env)).headers.get('x-subscription-fallback'),'1')
 code=403
 assert.equal((await get('raw',env)).status,422)
 env.LINK=''
 assert.equal((await get('raw',env)).status,422)
})
test('preview is read only, QR runs locally and copy uses guest link',async()=>{
 const env={KV:{get:async()=>line,put:()=>assert.fail()},TOKEN:'admin',GUESTTOKEN:'guest'}
 const u='https://test.example/admin'
 const html=await (await worker.fetch(new Request(u,{headers:{'user-agent':'Mozilla'}}),env)).text()
 const csrf=html.match(/name="csrf" value="([^"]+)"/)[1]
 const body=new URLSearchParams({csrf,content:[line,line,'bad://x'].join('\n'),action:'preview'})
 const r=await worker.fetch(new Request(u,{method:'POST',body}),env)
 const d=await r.json()
 assert.equal(d.duplicates,1);assert.equal(d.stats.quanx.count,1)
 const img={},a={href:html.match(/<article.*?<a href="([^"]+)"/)[1].replaceAll('&amp;','&')}
 assert.match(a.href,/token=guest/)
 const btn={parentElement:{querySelector:()=>a},dataset:{q:1}}
 let copied
 vm.runInNewContext(html.match(/<script nonce="[^"]+">([\s\S]*?)<\/script>/)[1],{document:{querySelectorAll:()=>[btn],querySelector:s=>s==='#img'?img:{showModal(){}}},navigator:{clipboard:{writeText:x=>copied=x}},setTimeout(){}})
 await btn.onclick();assert.match(img.innerHTML,/<svg/)
 btn.dataset={};await btn.onclick();assert.equal(copied,a.href)
})
test('client aliases and TLS preservation',async()=>{
 const env={LINK:line}
 for(const t of ['auto','v2rayn','v2rayng','hiddify','shadowrocket'])assert.equal(await (await get(t,env)).text(),await (await get('base64',env)).text())
 assert.match(await (await get('quanx',env)).text(),/tls-alpn=02683208687474702f312e31/)
 assert.match(await (await get('loon',env)).text(),/alpn="h2,http\/1.1"/)
})
test('unconfigured or shared secrets fail closed',async()=>{
 for(const env of [{},{TOKEN:'demo'},{TOKEN:'demo',GUESTTOKEN:'demo'}]){
  assert.equal((await worker.fetch(new Request('https://example.org/demo'),env)).status,503)
 }
})

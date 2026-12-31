import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
const env={TOKEN:'account',GUESTTOKEN:'guest',KV:{get:async()=>null}};
test('retired URLs cannot return a profile or edit KV',async()=>{
 for(const token of ['account','guest','old']) for(const method of ['GET','POST']){
  const r=await worker.fetch(new Request('https://example.org/?target=warp&token='+token,{method}),env);
  assert.equal(r.status,404);
  assert.equal(r.headers.get('cache-control'),'no-store');
 }
});
test('editor has no private link even with a stale binding',async()=>{
 const r=await worker.fetch(new Request('https://example.org/account',{headers:{'user-agent':'Mozilla'}}),{...env,WARP_CONFIG:JSON.stringify({key:'a'.repeat(48)})});
 const html=await r.text();
 assert.match(html,/target=base64/);
 assert.doesNotMatch(html,/target=warp|私人 VPS|a{48}/);
});
test('only manually pasted VLESS nodes are returned even with stale secret',async()=>{
 const uri='vless://11111111-1111-4111-8111-111111111111@192.0.2.1:443?security=tls&type=ws&path=%2Fa#Main';
 const extra=uri.replace('%2Fa','%2Fb').replace('#Main','#Warp');
 const get=async value=>atob(await (await worker.fetch(new Request('https://example.org/?token=guest&target=base64'),{TOKEN:'test',GUESTTOKEN:'guest',LINK:value,BASE64_EXTRA:extra})).text());
 assert.ok(!(await get(uri)).includes('#Warp'));
 assert.ok((await get(uri+'\n'+extra)).includes('#Warp'));
});
test('own private link is ignored without changing KV, other loops are rejected',async()=>{
 const v='vless://11111111-1111-4111-8111-111111111111@192.0.2.1:443?security=tls&type=ws&path=%2Fa#Main';
 const go=t=>worker.fetch(new Request('https://example.org/?token=guest&target=base64'),{...env,KV:{get:async()=>v+'\nhttps://example.org/?token=test&target='+t}});
 assert.equal((await go('warp')).status,200);
 assert.equal((await go('base64')).status,422);
});
test('empty source isolation remains available in Base64 without extra bindings',async t=>{
 t.mock.method(globalThis,'fetch',async()=>new Response('proxies: []'));
 const v='vless://11111111-1111-4111-8111-111111111111@192.0.2.1:443?security=tls&type=ws&path=%2Fa#Main';
 const go=target=>worker.fetch(new Request('https://example.org/?token=guest&target='+target),{TOKEN:'test',GUESTTOKEN:'guest',LINK:v+'\nhttps://empty.example'});
 const r=await go('base64');
 assert.equal(r.status,200);assert.equal(r.headers.get('x-subscription-empty-sources'),'1');
 const clash=await go('clash');assert.equal(clash.status,200);assert.equal(clash.headers.get('x-subscription-failed'),'1');
});

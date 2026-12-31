import test from 'node:test';
import assert from 'node:assert/strict';
import {parse} from 'yaml';
import w from '../src/worker.js';
const src='https://warp.example/sub?token=example';
const node='vless://11111111-1111-4111-8111-111111111111@example.com:443?security=tls&type=ws&path=%2F#Plain';
const text=`proxies:
  - {name: A, type: masque, ip: 172.16.0.2, private-key: demo}
  - {name: B, type: wireguard, ip: 172.16.0.2, private-key: demo}
  - {name: C, type: openvpn, dialer-proxy: G, cert: "-----BEGIN DEMO-----", ca: "-----BEGIN DEMO-----", key: "-----BEGIN DEMO-----"}
proxy-groups:
  - {name: G, type: select, proxies: [A,B]}
external-controller: 0.0.0.0:9090`;
const get=(LINK,target='clash')=>w.fetch(new Request('https://example.org/?token=g&target='+target),{TOKEN:'a',GUESTTOKEN:'g',LINK});
test('WARP alone or mixed: namespaced local groups, no upstream controls',async t=>{
 t.mock.method(globalThis,'fetch',async()=>new Response(text));
 for(const main of [text,node+'\n'+src+'#A\n'+src+'#B']){
 const r=await get(main);assert.equal(r.status,200);
 const c=parse(await r.text());
 assert.equal(c.proxies.length,main===text?3:7);
 assert.ok(!c['external-controller']);
 for(const p of c.proxies.filter(p=>p.type==='openvpn'))assert.ok(c['proxy-groups'].find(g=>g.name===p['dialer-proxy']));
 }
});
test('non-Mihomo targets skip known WARP without fetching secrets',async t=>{
 const mock=t.mock.method(globalThis,'fetch',async()=>{throw Error('failed')});
 for(const target of ['base64','singbox']){
 const r=await get(node+'\n'+src,target);assert.equal(r.status,200);assert.equal(r.headers.get('x-subscription-skipped-warp'),'1');
 }
 assert.equal(mock.mock.calls.length,0);
 assert.equal((await get(node+'\n'+src)).status,200);
 assert.equal((await get(src)).status,422);
});
test('WARP retry and failed sources cannot force pinned nodes through ordinary Clash rendering',async t=>{
 let count=0;
 t.mock.method(globalThis,'fetch',async()=>new Response(++count===2?text:'error',{status:count===2?200:503}));
 const input=node+'\nhy2://demo@example.com:8443/?pinSHA256='+'aa'.repeat(32)+'\n'+src;
 const ok=await get(input);
 assert.equal(ok.status,200);assert.equal(ok.headers.get('x-subscription-warp-nodes'),'3');
 const fallback=await get(input);
 assert.equal(fallback.status,200);assert.equal(fallback.headers.get('x-subscription-warp-errors'),'1-request');
 assert.equal(parse(await fallback.text()).proxies.length,1);
});


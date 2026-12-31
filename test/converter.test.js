import test from 'node:test';
import assert from 'node:assert/strict';
import { parse as yamlParse } from 'yaml';
import { parseSubscription, parseURI, encode64, decode64, uniqueNodes } from '../src/nodes.js';
import { render, toURI, toClash } from '../src/render.js';
import worker, { collect, targetFormat, limitedText } from '../src/worker.js';

const id = '11111111-1111-4111-8111-111111111111';
const vless = `vless://${id}@198.51.100.1:443?security=tls&type=ws&host=cdn.example.com&sni=tls.example.com&path=%2Fws%3Fed%3D2048#香港`;
const reality = `vless://${id}@198.51.100.2:443?security=reality&sni=example.com&pbk=${"A".repeat(43)}&sid=0123456789abcdef&flow=xtls-rprx-vision#Reality`;
const vmess = `vmess://${encode64(JSON.stringify({ v: '2', ps: '测试', add: '2001:db8::1', port: '443', id, aid: '0', scy: 'auto', net: 'ws', type: 'none', host: 'cdn.example.com', path: '/ws', tls: 'tls', sni: 'cdn.example.com' }))}`;
const ss = `ss://${encode64('aes-128-gcm:p:a:ss')}@[2001:db8::2]:1234#SS`;
const trojan = 'trojan://p%40ss%3Aword@198.51.100.3:443?sni=example.com#Trojan';
const hy2 = 'hysteria2://password@198.51.100.4:443?sni=example.com&obfs=salamander&obfs-password=secret#HY2';
const tuic = `tuic://${id}:password@198.51.100.5:443?sni=example.com&alpn=h3#TUIC`;
const fixture = [vless, reality, vmess, ss, trojan, hy2, tuic].join('\n');
const env = { TOKEN: 'secret', GUESTTOKEN: 'guest', LINK: fixture };

test('Unicode Base64, IPv6 and credentials survive parsing', () => {
  assert.equal(decode64(encode64('香港😀')), '香港😀');
  const nodes = parseSubscription(encode64(fixture));
  assert.equal(nodes.length, 7);
  assert.equal(nodes[0].tag, '香港');
  assert.equal(nodes[0].transport.max_early_data, 2048);
  assert.equal(nodes[0].transport.path, '/ws');
  assert.equal(nodes[3].server, '2001:db8::2');
  assert.equal(nodes[3].password, 'p:a:ss');
  assert.equal(nodes[4].password, 'p@ss:word');
});
test('six formats render complete documents', () => {
  const nodes = uniqueNodes(parseSubscription([vmess, ss, trojan].join('\n')));
  for (const target of ['singbox', 'clash', 'surge', 'quanx', 'loon', 'base64']) {
    const { body } = render(nodes, target);
    assert.ok(body.length > 50);
    if (target === 'singbox') {
      const c = JSON.parse(body); assert.equal(c.dns.servers[0].type, 'udp'); assert.ok(!body.includes('inet4_address')); assert.equal(c.outbounds.filter(n => n.server).length, 3);
    } else if (target === 'clash') assert.equal(yamlParse(body).proxies.length, 3);
    else if (target === 'base64') assert.equal(parseSubscription(body).length, 3);
    else assert.ok(body.includes(target === 'quanx' ? '[server_local]' : '[Proxy]'));
  }
});
test('URI round trip preserves normalized connection fields', () => {
  for (const n of parseSubscription(fixture)) assert.deepEqual(parseURI(toURI(n)), n);
});
test('VMess gRPC service name survives URI conversion', () => {
  const n = parseURI(vmess); n.transport = { type: 'grpc', service_name: 'my-service' };
  assert.deepEqual(parseURI(toURI(n)), n);
});
test('Clash YAML and Sing-box JSON sources normalize back to nodes', () => {
  const nodes = uniqueNodes(parseSubscription(fixture));
  const clash = parseSubscription(render(nodes, 'clash').body);
  for (let i = 0; i < nodes.length; i++) assert.deepEqual(toClash(clash[i]), toClash(nodes[i]));
  assert.deepEqual(parseSubscription(render(nodes, 'singbox').body), nodes);
});
test('explicit format works without UA and overrides UA', () => {
  assert.equal(targetFormat(new URL('https://a/?singbox')), 'singbox');
  assert.equal(targetFormat(new URL('https://a/?target=loon'), 'sing-box'), 'loon');
  assert.equal(targetFormat(new URL('https://a/?b64'), 'sing-box'), 'base64');
  for (const [ua, result] of [['sing-box/1.15','singbox'], ['mihomo','clash'], ['Quantumult X','quanx'], ['Surge','surge'], ['Loon','loon']]) assert.equal(targetFormat(new URL('https://a/'), ua), result);
});
test('deduplication and reserved/duplicate names', () => {
  const n = parseURI(ss), other = { ...n, server_port: 555 };
  const list = uniqueNodes([{ ...n, tag: 'AUTO' }, { ...other, tag: 'AUTO' }, { ...n, tag: 'other' }]);
  assert.equal(list.length, 2); assert.notEqual(list[0].tag, 'AUTO'); assert.notEqual(list[0].tag, list[1].tag);
});
test('unsupported parameters and target protocols fail explicitly', () => {
  assert.throws(() => parseURI(vless.replace('#香港', '&bad=x#香港')), /bad/);
});
test('unknown transport, plugin, and config fields are rejected', () => {
  assert.throws(() => parseURI(vless.replace('type=ws','type=unknown')), /传输/);
  assert.throws(() => parseURI(ss.replace('#SS', '?plugin=obfs-local#SS')), /插件/);
  const node = parseURI(trojan); node.multiplex = { enabled: true };
  assert.throws(() => parseSubscription(JSON.stringify({ outbounds: [node] })), /multiplex/);
  assert.throws(() => render([parseURI(vless)], 'surge'), /vless/);
  assert.throws(() => render([parseURI(reality)], 'loon'), /Reality/);
  assert.throws(() => render([parseURI(vless)], 'quanx'), /early data/);
  assert.throws(() => parseURI(vless.replace('#香港', '&obfs=salamander#香港')), /obfs/);
  assert.throws(() => render([{ ...parseURI(trojan), password: 'p#comment' }], 'surge'), /文本格式/);
});
test('sources fetched without incoming credentials and no converter requests', async () => {
  const calls = [];
  const nodes = await collect(ss, 'https://airport.example/sub?token=upstream', 'https://worker.example', async (url, init) => {
    calls.push([url, init]); return new Response(encode64(trojan));
  });
  assert.equal(nodes.length, 2); assert.equal(calls.length, 1);
  assert.equal(calls[0][1].headers['User-Agent'], 'v2rayN/Local-Workers-SUB');
  assert.equal(Object.keys(calls[0][1].headers).length, 2);
  assert.ok(calls[0][1].signal);
});
test('failed upstream never becomes successful empty or Base64 configuration', async () => {
  await assert.rejects(collect('', 'https://a.example/?token=secret', 'https://worker.example', async () => new Response('bad', { status: 503 })), /HTTP 503/);
  await assert.rejects(collect('', 'https://worker.example/sub', 'https://worker.example', async () => assert.fail('must not fetch self')), /地址/);
});
test('fetch endpoint returns valid JSON or explicit non-200 error', async () => {
  let r = await worker.fetch(new Request('https://w.example/?token=secret&singbox'), env);
  assert.equal(r.status, 200); assert.equal((await r.json()).outbounds.filter(n => n.server).length, 7);
  r = await worker.fetch(new Request('https://w.example/?token=secret&surge'), env);
  assert.equal(r.status,200);assert.ok(Number(r.headers.get('x-subscription-skipped-ordinary'))>0);assert.match(await r.text(),/\[Proxy\]/);
  r = await worker.fetch(new Request('https://w.example/?token=secret&singbox'), { ...env, LINK: '' });
  assert.equal(r.status, 422);
});
test('mixed preferred-IP subscriptions produce HTTPUpgrade JSON and preserve XHTTP/XMUX for Xray', async (t) => {
  const httpSource = 'https://httpupgrade.example/test-token/sub';
  const xhttpSource = 'https://xhttp.example/test-token/sub';
  const domain = 'origin.example.com';
  const httpPath = '/hu2-httpupgrade/';
  const xhttpPath = '/hu2-xhttp/';
  const common = `vless://${id}@198.51.100.20:443?encryption=none&security=tls&host=${domain}&sni=${domain}&fp=chrome`;
  const extra = { xPaddingBytes: '10-20', xmux: { maxConnections: 4 } };
  const httpLink = common + '&type=httpupgrade&alpn=http%2F1.1&path=' + encodeURIComponent(httpPath) + '#HTTPUpgrade';
  const xhttpLink = common + '&type=xhttp&mode=auto&path=' + encodeURIComponent(xhttpPath) + '&extra=' + encodeURIComponent(JSON.stringify(extra)) + '#XHTTP';
  const feeds = new Map([[httpSource, httpLink], [xhttpSource, xhttpLink]]);
  t.mock.method(globalThis, 'fetch', async url => {
    assert.ok(feeds.has(url));
    return new Response(encode64(feeds.get(url)));
  });
  const mixed = { ...env, LINK: [httpSource, xhttpSource].join('\n') };
  const singboxRequest = new Request('https://w.example/?token=secret&target=singbox');
  const json = await worker.fetch(singboxRequest, mixed);
  assert.equal(json.status, 200);
  assert.equal(json.headers.get('x-subscription-skipped-xhttp'), '1');
  const config = await json.json();
  const [node] = parseSubscription(JSON.stringify(config));
  assert.deepEqual(node.transport, { type: 'httpupgrade', host: domain, path: httpPath });
  assert.deepEqual(node.tls.alpn, ['http/1.1']);
  assert.equal(node.tls.server_name, domain);
  assert.deepEqual(config.outbounds.find(n => n.tag === 'AUTO').outbounds, ['HTTPUpgrade']);
  assert.deepEqual(parseURI(toURI(node)), node);
  const base64 = await worker.fetch(new Request('https://w.example/?token=secret&target=base64'), mixed);
  assert.equal(base64.status, 200);
  const xrayNodes = parseSubscription(await base64.text());
  assert.equal(xrayNodes.length, 2);
  assert.deepEqual(xrayNodes[1].transport, { type: 'xhttp', host: domain, path: xhttpPath, mode: 'auto', extra });
  const xhttpOnly = await worker.fetch(singboxRequest, { ...mixed, LINK: xhttpSource });
  assert.equal(xhttpOnly.status, 422);
  assert.match((await xhttpOnly.json()).error, /XHTTP\/XMUX.*target=base64/);
  assert.throws(() => render(xrayNodes, 'clash'), /httpupgrade/);
  assert.throws(() => parseURI(xhttpLink.replace(encodeURIComponent(JSON.stringify(extra)), 'null')), /extra/);
});
test('guest cannot mutate KV; admin can; old KV key remains readable', async () => {
  const data = new Map([['/LINK.txt', ss]]);
  const KV = { get: async k => data.get(k) ?? null, put: async (k,v) => data.set(k,v) };
  let r = await worker.fetch(new Request('https://w.example/?token=guest', { method: 'POST', body: trojan }), { ...env, KV });
  assert.equal(r.status, 403); assert.equal(data.size, 1);
  r = await worker.fetch(new Request('https://w.example/?token=secret&singbox'), { ...env, KV });
  assert.equal((await r.json()).outbounds.filter(n => n.server).length, 1);
  r = await worker.fetch(new Request('https://w.example/secret', { method: 'POST', body: trojan }), { ...env, KV });
  assert.equal(r.status, 200); assert.equal(data.get('LINK.txt'), trojan);
});
test('concurrent environments do not leak nodes/tokens', async () => {
  const [a,b] = await Promise.all([
    worker.fetch(new Request('https://a/?token=secret&singbox'), { ...env, LINK: ss }),
    worker.fetch(new Request('https://b/?token=second&singbox'), { ...env, TOKEN: 'second', LINK: trojan })
  ]);
  assert.equal((await a.json()).outbounds[2].type, 'shadowsocks');
  assert.equal((await b.json()).outbounds[2].type, 'trojan');
});
test('bounded streaming rejects oversized input', async () => { await assert.rejects(limitedText(new Response('12345'), 4), /大小/); });
test('editor escapes pasted markup', async () => {
  const KV = { get: async () => '</textarea><script>alert(1)</script>' };
  const r = await worker.fetch(new Request('https://w.example/secret', { headers: { 'User-Agent': 'Mozilla/5.0' } }), { ...env, KV });
  const html = await r.text(); assert.ok(!html.includes('<script>')); assert.ok(html.includes('&lt;script&gt;'));
});

test('editor forms save with null Origin, while forged forms cannot write KV', async () => {
  let saved = ss;
  const KV = { get: async () => saved, put: async (key, value) => { saved = value; } };
  const page = await worker.fetch(new Request('https://w.example/secret', { headers: { 'User-Agent': 'Mozilla/5.0' } }), { ...env, KV });
  assert.equal(page.headers.get('referrer-policy'), 'same-origin');
  const html = await page.text();
  const proof = html.match(/name="csrf" value="([a-f0-9]+)"/)[1];
  for (const origin of ['null', 'https://w.example']) {
    const result = await worker.fetch(new Request('https://w.example/secret', { method: 'POST', headers: { Origin: origin }, body: new URLSearchParams({ csrf: proof, content: trojan }) }), { ...env, KV });
    assert.equal(result.status, 303); assert.equal(saved, trojan);
  }
  for (const csrf of ['', 'forged']) {
    const result = await worker.fetch(new Request('https://w.example/secret', { method: 'POST', headers: { Origin: 'https://evil.example' }, body: new URLSearchParams({ csrf, content: 'bad' }) }), { ...env, KV });
    assert.equal(result.status, 403); assert.equal(saved, trojan);
  }
  const otherHost = await worker.fetch(new Request('https://other.example/secret', { method: 'POST', body: new URLSearchParams({ csrf: proof, content: 'bad' }) }), { ...env, KV });
  assert.equal(otherHost.status, 403); assert.equal(saved, trojan);
});

export { fixture };

test('Hysteria2 certificate pins survive sing-box and URI conversion', () => {
  const fingerprint = 'ab'.repeat(32);
  const expected = Buffer.from(fingerprint, 'hex').toString('base64');
  for (const pin of [fingerprint, fingerprint.match(/../g).join(':').toUpperCase()]) {
    const uri = 'hy2://demo@example.com:8443/?insecure=1&mport=20000-21000,22000&pinSHA256=' + pin;
    const [node] = parseSubscription(uri);
    assert.deepEqual(node.tls.certificate_sha256, [expected]);
    assert.deepEqual(node.server_ports, ['20000:21000', '22000:22000']);
    assert.equal(node.server_port, undefined);
    const config = render([node], 'singbox').body;
    assert.deepEqual(parseSubscription(config)[0].tls, node.tls);
    assert.deepEqual(parseSubscription(render([node], 'base64').body)[0], node);
    assert.throws(() => render([node], 'clash'), /证书 SHA-256/);
  }
  assert.throws(() => parseSubscription('hy2://demo@example.com/?pinSHA256=bad'), /pinSHA256/);
});

test('remote URL fragments prefix node names and stay out of upstream requests', async () => {
  const source = 'https://source.example/sub?clash=3&extend=1';
  const fetcher = async url => {
    assert.equal(url, source);
    return new Response(vless);
  };
  const [node] = await collect(source + '#%69kuu', '', 'https://worker.example', fetcher);
  assert.equal(node.tag, 'ikuu-香港');
  const [unprefixed] = await collect(source + '#', '', 'https://worker.example', fetcher);
  assert.equal(unprefixed.tag, '香港');
});


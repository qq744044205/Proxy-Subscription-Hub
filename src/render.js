import { parse, stringify } from 'yaml';
import { encode64 } from './nodes.js';

const assert = (ok, message) => { if (!ok) throw new Error(message); };
const addr = n => n.server.includes(':') ? `[${n.server}]` : n.server;
function value(v) { v = String(v); assert(!/[\r\n,"|;#]/.test(v) && v.trim() === v, '此文本格式无法无损表示含分隔符、注释符或首尾空白的参数'); return v; }
export function capability(n, target) {
  if (target === 'clash') return;
  if (target === 'base64') {
    assert(n.type !== 'vmess' || (!n.tls?.reality?.enabled && !n.packet_encoding), 'Base64 VMess 无法保留 Reality/packet_encoding');
    assert(!n.network, 'Base64 URI 无法保留 network 限制');
    assert(!n.transport?.headers || Object.keys(n.transport.headers).every(k => n.transport.type === 'ws' && k === 'Host'), 'URI 不支持此传输的自定义 Headers');
    assert(!n.transport?.max_early_data || n.transport.early_data_header_name === 'Sec-WebSocket-Protocol', 'URI 不支持此 early-data header');
    return;
  }
  assert(['shadowsocks', 'vmess', 'trojan', ...(target !== 'surge' ? ['vless'] : ['hysteria2'])].includes(n.type), `${target} 内置输出尚不支持 ${n.type}，请使用支持该协议的客户端`);
  assert(!n.tls?.certificate_sha256,'证书固定');
  if(n.type==='hysteria2')assert((!n.obfs||n.obfs.type==='salamander'&&n.obfs.password)&&!n.server_ports&&n.tls?.enabled,'Hysteria2 扩展参数');
  assert(!n.tls?.reality, `${target} 内置输出尚未实现 Reality`);
  assert(!n.tls?.utls?.enabled || (target==='loon'&&n.tls.utls.fingerprint==='chrome'), `${target} 内置输出尚未实现自定义 TLS 指纹`);
  assert(!n.tls?.alpn?.length || (target==='surge'?n.type==='hysteria2'&&n.tls.alpn.join(',')==='h3':(target==='loon'||n.type==='trojan')&&n.tls.alpn.every(x=>/^[a-zA-Z0-9./_-]{1,64}$/.test(x))), `${target} 内置输出尚未实现自定义 ALPN`);
  assert(!n.flow && !n.packet_encoding, `${target} 内置输出尚未实现 flow/packet_encoding`);
  assert(!n.transport || n.transport.type === 'ws', `${target} 内置输出不支持 ${n.transport?.type}`);
  assert(!n.transport?.max_early_data, `${target} 内置输出尚未实现 WebSocket early data`);
  assert(!n.transport?.headers || Object.keys(n.transport.headers).every(k => k === 'Host'), `${target} 内置输出尚未实现自定义 WebSocket Headers`);
  assert(!n.alter_id, `${target} 内置输出只支持 VMess AEAD（alterId=0）`);
  assert(n.network !== 'udp', `${target} 内置输出尚不支持仅 UDP 节点`);
  if (n.type === 'trojan') assert(n.tls?.enabled, `${target} Trojan 要求 TLS`);
  if (target === 'loon' && n.type === 'trojan') assert(!n.transport, 'Loon 内置输出暂只支持 Trojan TCP');
  if (target === 'surge' && n.type === 'vmess') assert(['auto', 'aes-128-gcm'].includes(n.security || 'auto'), 'Surge VMess 无法保留此加密方式');
  if (target === 'quanx' && n.transport && n.tls?.server_name && n.transport.headers?.Host) assert(n.tls.server_name === n.transport.headers.Host, 'Quantumult X 的 WSS 输出要求 SNI 与 Host 一致');
}
export function toClash(n) {
  assert(!n.tls?.certificate_sha256, 'Clash 内置输出尚不支持证书 SHA-256 固定');
  assert(!n.server_ports, 'Clash 内置输出尚不支持端口跳跃');
  assert(!n.transport || ['ws', 'grpc', 'xhttp'].includes(n.transport.type), `Clash 内置输出不支持 ${n.transport?.type}`);
  const p = { name: n.tag, type: n.type === 'shadowsocks' ? 'ss' : n.type, server: n.server, port: n.server_port, udp: n.network !== 'tcp' };
  assert(n.network !== 'udp', 'Clash 内置输出暂不支持仅 UDP 节点');
  if (n.uuid) p.uuid = n.uuid;
  if (n.password) p.password = n.password;
  if (n.method) p.cipher = n.method;
  if (n.type === 'vmess') { p.cipher = n.security || 'auto'; p.alterId = n.alter_id || 0; }
  if (n.flow) p.flow = n.flow;
  if (n.packet_encoding) p['packet-encoding'] = n.packet_encoding;
  if (n.tls?.enabled) {
    if (['vless', 'vmess'].includes(n.type)) p.tls = true;
    if (n.tls.server_name) p[['vless', 'vmess'].includes(n.type) ? 'servername' : 'sni'] = n.tls.server_name;
    p['skip-cert-verify'] = !!n.tls.insecure;
    if (n.tls.alpn) p.alpn = n.tls.alpn;
    if (n.tls.utls?.enabled) p['client-fingerprint'] = n.tls.utls.fingerprint;
    if (n.tls.reality?.enabled) {
      const reality = n.tls.reality;
      p['reality-opts'] = { 'public-key': reality.public_key, 'short-id': reality.short_id || '' };
      if (reality.support_x25519mlkem768 !== undefined) p['reality-opts']['support-x25519mlkem768'] = reality.support_x25519mlkem768;
    }
  }
  if (n.transport) {
    p.network = n.transport.type;
    if (n.transport.type === 'ws') {
      p['ws-opts'] = { path: n.transport.path || '/', headers: n.transport.headers || {} };
      if (n.transport.max_early_data) { p['ws-opts']['max-early-data'] = n.transport.max_early_data; p['ws-opts']['early-data-header-name'] = n.transport.early_data_header_name; }
    } else if(n.transport.type==='xhttp') {
      const t=n.transport,e=t.extra||{},x=e.xmux||{};
      assert(n.type==='vless' && Object.keys(e).every(k=>['xPaddingBytes','xmux'].includes(k)) &&
        Object.keys(x).every(k=>k==='maxConnections'),'Clash 不支持此 XHTTP 参数');
      const o=p['xhttp-opts']={path:t.path||'/',mode:t.mode||'auto'};
      if(t.host)o.host=t.host;
      if(e.xPaddingBytes)o['x-padding-bytes']=e.xPaddingBytes;
      if(x.maxConnections)o['reuse-settings']={'max-connections':x.maxConnections};
    } else p['grpc-opts'] = { 'grpc-service-name': n.transport.service_name || '' };
  }
  if (n.obfs) { p.obfs = n.obfs.type; p['obfs-password'] = n.obfs.password; }
  if (n.up_mbps) p.up = n.up_mbps;
  if (n.down_mbps) p.down = n.down_mbps;
  if (n.congestion_control) p['congestion-controller'] = n.congestion_control;
  if (n.udp_relay_mode) p['udp-relay-mode'] = n.udp_relay_mode;
  return p;
}
export function toURI(n) {
  const q = new URLSearchParams();
  if (n.server_ports) q.set('mport', n.server_ports.map(range => range.replace(':', '-')).join(','));
  const pins = n.tls?.certificate_sha256;
  if (pins) {
    assert(n.type === 'hysteria2' && pins.length === 1, 'Base64 URI 无法保留此证书 SHA-256 固定');
    const fingerprint = Array.from(atob(pins[0]), byte => byte.charCodeAt(0).toString(16).padStart(2, '0')).join('');
    q.set('pinSHA256', fingerprint);
  }
  if (n.tls?.enabled) {
    q.set('security', n.tls.reality?.enabled ? 'reality' : 'tls');
    if (n.tls.server_name) q.set('sni', n.tls.server_name);
    if (n.tls.insecure) q.set(n.type === 'hysteria2' ? 'insecure' : 'allowInsecure', '1');
    if (n.tls.alpn) q.set('alpn', n.tls.alpn.join(','));
    if (n.tls.utls?.enabled) q.set('fp', n.tls.utls.fingerprint);
    if (n.tls.reality?.enabled) {
      const reality = n.tls.reality;
      q.set('pbk', reality.public_key);
      q.set('sid', reality.short_id || '');
      if (reality.support_x25519mlkem768 !== undefined) q.set('support-x25519mlkem768', String(reality.support_x25519mlkem768));
    }
  } else q.set('security', 'none');
  if (n.flow) q.set('flow', n.flow);
  if (n.packet_encoding) q.set('packetEncoding', n.packet_encoding);
  if (n.transport) {
    q.set('type', n.transport.type);
    if (n.transport.type === 'grpc') q.set('serviceName', n.transport.service_name || '');
    else {
      let path = n.transport.path || '/';
      if (n.transport.max_early_data) path += `${path.includes('?') ? '&' : '?'}ed=${n.transport.max_early_data}`;
      q.set('path', path);
      const host = n.transport.host || n.transport.headers?.Host;
      if (host) q.set('host', host);
      if (n.transport.mode) q.set('mode', n.transport.mode);
      if (n.transport.extra) q.set('extra', JSON.stringify(n.transport.extra));
    }
  }
  const end = n.server_port ? `${addr(n)}:${n.server_port}` : addr(n), tag = encodeURIComponent(n.tag);
  if (n.type === 'shadowsocks') return `ss://${encode64(`${n.method}:${n.password}`)}@${end}#${tag}`;
  if (n.type === 'vmess') return `vmess://${encode64(JSON.stringify({ v: '2', ps: n.tag, add: n.server, port: String(n.server_port), id: n.uuid, aid: String(n.alter_id || 0), scy: n.security || 'auto', net: n.transport?.type || 'tcp', type: 'none', host: q.get('host') || '', path: n.transport?.type === 'grpc' ? n.transport.service_name : q.get('path') || '', tls: n.tls?.enabled ? 'tls' : '', sni: n.tls?.server_name || '', alpn: n.tls?.alpn?.join(',') || '', fp: n.tls?.utls?.fingerprint || '', allowInsecure: !!n.tls?.insecure }))}`;
  if (n.obfs) { q.set('obfs', n.obfs.type); q.set('obfs-password', n.obfs.password); }
  if (n.up_mbps) q.set('upmbps', n.up_mbps);
  if (n.down_mbps) q.set('downmbps', n.down_mbps);
  if (n.congestion_control) q.set('congestion_control', n.congestion_control);
  if (n.udp_relay_mode) q.set('udp_relay_mode', n.udp_relay_mode);
  const credential = n.type === 'tuic' ? `${encodeURIComponent(n.uuid)}:${encodeURIComponent(n.password)}` : encodeURIComponent(n.uuid || n.password);
  return `${n.type}://${credential}@${end}?${q}#${tag}`;
}
function textNode(n, target) {
  const t = n.tls, w = n.transport, host = w?.headers?.Host;
  if (target === 'quanx') {
    const method = n.type === 'shadowsocks' ? n.method : n.type === 'vmess' ? (n.security === 'auto' ? 'aes-128-gcm' : n.security || 'aes-128-gcm') : 'none';
    const a = [`${n.type}=${addr(n)}:${n.server_port}`, `password=${value(n.password || n.uuid)}`];
    if (n.type !== 'trojan') a.push(`method=${value(method)}`);
    if(n.type==='trojan'&&!w){
      a.push('over-tls=true')
      if(t.server_name)a.push('tls-host='+value(t.server_name))
    }else if (w || t?.enabled) a.push(`obfs=${w ? t?.enabled ? 'wss' : 'ws' : 'over-tls'}`);
    if (w) a.push(`obfs-uri=${value(w.path || '/')}`);
    if(t?.alpn?.length)a.push('tls-alpn='+t.alpn.map(x=>[x.length,...new TextEncoder().encode(x)].map(b=>b.toString(16).padStart(2,'0')).join('')).join(''))
    if ((n.type!=='trojan'||w)&&(host || t?.server_name)) a.push(`obfs-host=${value(host || t.server_name)}`);
    if (t?.enabled) a.push(`tls-verification=${!t.insecure}`);
    a.push(`udp-relay=${n.network !== 'tcp'}`, `tag=${n.tag}`);
    return a.join(', ');
  }
  const a = [n.type === 'shadowsocks' ? target === 'surge' ? 'ss' : 'Shadowsocks' : n.type, value(n.server), n.server_port];
  if (target === 'surge') {
    if (n.type === 'shadowsocks') a.push(`encrypt-method=${value(n.method)}`, `password=${value(n.password)}`);
    else a.push(`${n.type === 'vmess' ? 'username' : 'password'}=${value(n.uuid || n.password)}`);
    if(n.type==='hysteria2'){
      if(n.obfs)a.push('salamander-password='+value(n.obfs.password))
      if(n.down_mbps)a.push('download-bandwidth='+value(n.down_mbps))
    }
    if (n.type === 'vmess') a.push(`tls=${!!t?.enabled}`);
    if (t?.enabled) { a.push(`skip-cert-verify=${!!t.insecure}`); if (t.server_name) a.push(`sni=${value(t.server_name)}`); }
    if (w) { a.push('ws=true', `ws-path=${value(w.path || '/')}`); if (host) a.push(`ws-headers=Host:${value(host)}`); }
    if (n.type === 'shadowsocks') a.push(`udp-relay=${n.network !== 'tcp'}`);
    else assert(!n.network, 'Surge 内置输出无法保留此 network 限制');
  } else {
    if (n.type === 'shadowsocks' || n.type === 'vmess') a.push(value(n.method || (n.security === 'auto' ? 'aes-128-gcm' : n.security) || 'aes-128-gcm'));
    a.push(`"${value(n.password || n.uuid)}"`);
    if (['vmess', 'vless'].includes(n.type)) { a.push(`transport=${w ? 'ws' : 'tcp'}`, `over-tls=${!!t?.enabled}`); if (w) a.push(`path=${value(w.path || '/')}`); if (host) a.push(`host=${value(host)}`); }
    if (t?.enabled) { a.push(`skip-cert-verify=${!!t.insecure}`); if (t.server_name) a.push(`sni=${value(t.server_name)}`); }
    if(t?.utls?.enabled)a.push('tls-profile=chrome')
    if(t?.alpn?.length)a.push('alpn="'+t.alpn.join(',')+'"')
    a.push(`udp=${n.network !== 'tcp'}`);
  }
  return `${n.tag} = ${a.join(', ')}`;
}
export function singboxConfig(nodes) {
  assert(nodes.length, 'Sing-box 订阅没有可用节点');
  assert(nodes.every(n => n.transport?.type !== 'xhttp'), 'Sing-box 不支持 XHTTP/XMUX，请使用 target=base64 和 Xray 内核');
  return {
    log: { level: 'warn', timestamp: true },
    dns: { servers: [{ type: 'udp', tag: 'bootstrap', server: '223.5.5.5' }, { type: 'https', tag: 'remote', server: '1.1.1.1', path: '/dns-query', detour: 'PROXY' }], final: 'remote', strategy: 'ipv4_only' },
    inbounds: [{ type: 'tun', tag: 'tun-in', address: ['172.19.0.1/30'], auto_route: true, strict_route: true }],
    outbounds: [{ type: 'selector', tag: 'PROXY', outbounds: ['AUTO', ...nodes.map(n => n.tag)], default: 'AUTO' }, { type: 'urltest', tag: 'AUTO', outbounds: nodes.map(n => n.tag), url: 'https://www.gstatic.com/generate_204', interval: '5m' }, ...nodes, { type: 'direct', tag: 'DIRECT' }],
    route: { rules: [{ action: 'sniff' }, { protocol: 'dns', action: 'hijack-dns' }, { ip_is_private: true, action: 'route', outbound: 'DIRECT' }], final: 'PROXY', auto_detect_interface: true, default_domain_resolver: 'bootstrap' }
  };
}
function renderTunnel(nodes, target) {
  const entries = nodes.map(({ ipv6Tunnel, ...entry }) => entry);
  const output = render(entries, target);
  if (target !== 'clash') return { ...output, skippedTunnels: nodes.filter(n => n.ipv6Tunnel).length };
  const config = parse(output.body);
  const names = new Set(nodes.map(n => n.tag));
  for (const node of nodes) {
    if (!node.ipv6Tunnel) continue;
    let name = node.tag + ' WG IPv6';
    while (names.has(name)) name += '_';
    names.add(name);
    config.proxies.push({ ...node.ipv6Tunnel, name, 'dialer-proxy': node.tag });
    if (nodes.length === 1) {
      config.ipv6 = true;
      config.rules.unshift('IP-CIDR6,::/0,' + name);
    } else {
      config['proxy-groups'][0].proxies.push(name);
    }
  }
  return { ...output, body: stringify(config) };
}

export function render(nodes, target) {
  if (nodes.some(n => n.ipv6Tunnel)) return renderTunnel(nodes, target);
  if (target === 'singbox') {
    const withoutXhttp = nodes.filter(n => n.transport?.type !== 'xhttp');
    const supported = withoutXhttp.filter(n => n.tls?.reality?.support_x25519mlkem768 === undefined);
    const skippedXhttp = nodes.length - withoutXhttp.length;
    const skippedRealityHybrid = withoutXhttp.length - supported.length;
    assert(supported.length || !skippedRealityHybrid, 'Sing-box 输出没有可用节点，请使用 target=clash 或 target=base64 保留 Reality 握手选项');
    assert(supported.length || !skippedXhttp, 'Sing-box 不支持 XHTTP/XMUX，请使用 target=base64 和 Xray 内核');
    return { body: JSON.stringify(singboxConfig(supported), null, 2), type: 'application/json', skippedXhttp, skippedRealityHybrid };
  }
  for (let i = 0; i < nodes.length; i++) {
    try { capability(nodes[i], target); } catch (e) { throw new Error(`节点 ${i + 1}: ${e.message}`); }
  }
  if (target === 'base64') return { body: encode64(nodes.map(toURI).join('\n')), type: 'text/plain' };
  if (target === 'clash') return { body: stringify({ 'mixed-port': 7890, 'allow-lan': false, mode: 'rule', 'log-level': 'warning', proxies: nodes.map(toClash), 'proxy-groups': [{ name: 'PROXY', type: 'select', proxies: ['AUTO', ...nodes.map(n => n.tag)] }, { name: 'AUTO', type: 'url-test', proxies: nodes.map(n => n.tag), url: 'https://www.gstatic.com/generate_204', interval: 300 }], rules: ['IP-CIDR,10.0.0.0/8,DIRECT,no-resolve', 'IP-CIDR,172.16.0.0/12,DIRECT,no-resolve', 'IP-CIDR,192.168.0.0/16,DIRECT,no-resolve', 'MATCH,PROXY'] }), type: 'text/yaml' };
  const lines = nodes.map(n => textNode(n, target)).join('\n'), names = nodes.map(n => n.tag).join(', ');
  if (target === 'quanx') return { body: `[general]\n[dns]\nserver=223.5.5.5\n[server_local]\n${lines}\n[policy]\nstatic=PROXY, ${names}\n[filter_local]\nfinal, PROXY\n`, type: 'text/plain' };
  assert(['surge', 'loon'].includes(target), '未知输出格式');
  return { body: `[General]\ndns-server = 223.5.5.5\n[Proxy]\n${lines}\n[Proxy Group]\nPROXY = select, ${names}\n[Rule]\nFINAL,PROXY\n`, type: 'text/plain' };
}


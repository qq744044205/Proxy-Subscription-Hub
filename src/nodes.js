import { parseDocument } from 'yaml';

const fail = message => { throw new Error(message); };
export const encode64 = text => btoa(Array.from(new TextEncoder().encode(text), b => String.fromCharCode(b)).join(''));
export function decode64(text) {
  text = text.trim().replace(/-/g, '+').replace(/_/g, '/');
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(text)) fail('Base64 格式错误');
  return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(text), c => c.charCodeAt(0)));
}
const bool = x => x === true || x === 'true' || x === '1' || x === 1;
function keys(object, allowed, context) {
  for (const key of Object.keys(object || {})) if (!allowed.split(' ').includes(key)) fail(`${context} 尚不支持字段 ${key}`);
}
function clean(node) {
  const fields = {
    shadowsocks: 'method password', vmess: 'uuid security alter_id tls transport packet_encoding',
    vless: 'uuid flow tls transport packet_encoding', trojan: 'password tls transport',
    hysteria2: 'password tls obfs up_mbps down_mbps server_ports', tuic: 'uuid password tls congestion_control udp_relay_mode'
  };
  if (!fields[node.type]) fail(`暂不支持节点协议 ${node.type}`);
  keys(node, `type tag server server_port network ${fields[node.type]}`, '节点');
  node.server = String(node.server || '').replace(/^\[|\]$/g, '');
  node.server_port = Number(node.server_port);
  if (!node.server || /[\s,\r\n]/.test(node.server)) fail('节点服务器地址无效');
  if (node.server_ports !== undefined) {
    if (!Array.isArray(node.server_ports) || !node.server_ports.length || node.server_ports.some(range => {
      if (typeof range !== 'string' || !/^\d{1,5}:\d{1,5}$/.test(range)) return true;
      const [start, end] = range.split(':').map(Number);
      return start < 1 || end > 65535 || start > end;
    })) fail('节点端口跳跃范围无效');
    delete node.server_port;
  } else if (!Number.isInteger(node.server_port) || node.server_port < 1 || node.server_port > 65535) fail('节点端口无效');
  node.tag = String(node.tag || `${node.type}-${node.server}`);
  if (['vless', 'vmess', 'tuic'].includes(node.type) && !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(node.uuid || '')) fail('节点 UUID 无效');
  if (['shadowsocks', 'trojan', 'hysteria2', 'tuic'].includes(node.type) && !node.password) fail('节点缺少密码');
  if (node.type === 'shadowsocks' && !node.method) fail('Shadowsocks 缺少加密方式');
  if (node.network && !['tcp', 'udp'].includes(node.network)) fail('节点 network 无效');
  if (node.packet_encoding && !['xudp', 'packetaddr'].includes(node.packet_encoding)) fail('节点 packet_encoding 无效');
  if (node.type !== 'vless' && node.flow) fail('节点 flow 只适用于 VLESS');
  if (node.transport && !['vless', 'vmess', 'trojan'].includes(node.type)) fail('节点协议不支持此 transport');
  if (node.tls && node.type === 'shadowsocks') fail('暂不支持 Shadowsocks over TLS');
  if (['hysteria2', 'tuic'].includes(node.type) && !node.tls?.enabled) fail('节点协议要求 TLS');
  const pins = node.tls?.certificate_sha256;
  if (pins !== undefined && (!node.tls.enabled || !Array.isArray(pins) || !pins.length ||
    pins.some(pin => typeof pin !== 'string' || !/^[A-Za-z0-9+/]{42}[AEIMQUYcgkosw048]=$/.test(pin)))) {
    fail('TLS 证书 SHA-256 指纹无效');
  }
  if (node.obfs && (node.type !== 'hysteria2' || node.obfs.type !== 'salamander' || !node.obfs.password)) fail('节点 obfs 无效');
  for (const k of ['up_mbps', 'down_mbps']) if (node[k] !== undefined && (!Number.isFinite(node[k]) || node[k] <= 0)) fail('节点带宽参数无效');
  if (node.alter_id !== undefined && (!Number.isInteger(node.alter_id) || node.alter_id < 0)) fail('VMess alterId 无效');
  if (node.flow && node.flow !== 'xtls-rprx-vision') fail('不支持此 VLESS flow');
  if (node.flow && (node.transport || !node.tls?.enabled)) fail('Vision 需要 TCP 和 TLS/Reality');
  if (node.tls?.reality && (!node.tls.reality.public_key || !node.tls.server_name)) fail('Reality 缺少 public key 或 SNI');
  return node;
}
export function parseURI(line) {
  const scheme = line.split('://')[0].toLowerCase();
  if (scheme === 'vmess') {
    const v = JSON.parse(decode64(line.slice(8)));
    keys(v, 'v ps add port id aid scy net type host path tls sni alpn fp allowInsecure', 'VMess');
    if (v.type && v.type !== 'none') fail('VMess 不支持此伪装类型');
    const q = new URLSearchParams({ type: v.net || 'tcp', security: v.tls || 'none', path: v.path || '/', serviceName: v.net === 'grpc' ? v.path || '' : '', host: v.host || '', sni: v.sni || v.host || '', alpn: v.alpn || '', fp: v.fp || '', allowInsecure: String(v.allowInsecure || '') });
    return clean({ type: 'vmess', tag: v.ps, server: v.add, server_port: v.port, uuid: v.id, security: v.scy || 'auto', alter_id: Number(v.aid || 0), ...extras(q) });
  }
  let input = line;
  if (scheme === 'ss') {
    const [body, fragment = ''] = line.slice(5).split('#');
    if (!body.includes('@')) input = `ss://${decode64(body)}#${fragment}`;
  }
  const u = new URL(input), q = u.searchParams;
  const type = { ss: 'shadowsocks', hy2: 'hysteria2' }[scheme] || scheme;
  if (!['vless', 'trojan', 'shadowsocks', 'hysteria2', 'tuic'].includes(type)) fail(`不支持输入协议 ${scheme}`);
  const xhttp = type === 'vless' && q.get('type') === 'xhttp';
  const common = 'security sni peer alpn fp pbk sid allowInsecure insecure allow_insecure';
  const queryFields = {
    vless: `${common} support-x25519mlkem768 type encryption flow host path serviceName mode packetEncoding headerType pcs quicSecurity${xhttp ? ' extra' : ''}`,
    trojan: `${common} type host path serviceName mode`,
    hysteria2: `${common} obfs obfs-password upmbps downmbps pinSHA256 mport`,
    tuic: `${common} congestion_control udp_relay_mode`, shadowsocks: 'plugin'
  };
  keys(Object.fromEntries(q), queryFields[type], '节点链接');
  const hybrid = q.getAll('support-x25519mlkem768');
  if (hybrid.length && (q.get('security') !== 'reality' || hybrid.length !== 1 || !/^(true|false|1|0)$/.test(hybrid[0]))) {
    fail('Reality support-x25519mlkem768 必须是单个布尔值');
  }
  if (q.getAll('headerType').some(value => value && value !== 'none') ||
    q.getAll('pcs').some(Boolean) ||
    q.getAll('quicSecurity').some(value => value && value !== 'none')) {
    fail('不支持非默认 VLESS headerType、pcs 或 quicSecurity');
  }
  if (q.get('encryption') && q.get('encryption') !== 'none') fail('暂不支持 VLESS encryption');
  if (q.get('plugin')) fail('暂不支持 Shadowsocks 插件，请使用无插件订阅');
  if (q.get('mode') && !xhttp && q.get('mode') !== 'gun') fail('暂不支持此 gRPC mode');
  const n = { type, tag: decodeURIComponent(u.hash.slice(1)), server: u.hostname, server_port: u.port || (['trojan', 'hysteria2', 'tuic'].includes(type) ? 443 : 0) };
  const user = decodeURIComponent(u.username);
  if (type === 'shadowsocks') {
    const credential = u.password ? `${user}:${decodeURIComponent(u.password)}` : decode64(user);
    const colon = credential.indexOf(':');
    if (colon < 1) fail('Shadowsocks 凭据格式错误');
    n.method = credential.slice(0, colon); n.password = credential.slice(colon + 1);
    if ([...q].length) fail('Shadowsocks 查询参数暂不支持');
  } else {
    if (type === 'vless' || type === 'tuic') n.uuid = user;
    if (type === 'trojan' || type === 'hysteria2') n.password = user + (u.password ? `:${decodeURIComponent(u.password)}` : '');
    if (type === 'tuic') n.password = decodeURIComponent(u.password);
    Object.assign(n, extras(q, type !== 'vless', xhttp));
    if (q.get('flow')) n.flow = q.get('flow');
    if (q.get('packetEncoding')) n.packet_encoding = q.get('packetEncoding');
    if (type === 'hysteria2') {
      if (q.has('mport')) {
        const ports = q.getAll('mport');
        if (ports.length !== 1 || !/^\d{1,5}(?:-\d{1,5})?(?:,\d{1,5}(?:-\d{1,5})?)*$/.test(ports[0])) fail('节点 mport 格式无效');
        n.server_ports = ports[0].split(',').map(range => {
          const [start, end = start] = range.split('-');
          return `${Number(start)}:${Number(end)}`;
        });
      }
      if (q.has('pinSHA256')) {
        const pins = q.getAll('pinSHA256');
        const fingerprint = pins[0];
        if (pins.length !== 1 || !/^(?:[0-9a-f]{64}|[0-9a-f]{2}(?::[0-9a-f]{2}){31})$/i.test(fingerprint)) {
          fail('节点 pinSHA256 格式无效');
        }
        if (!n.tls?.enabled) fail('节点 pinSHA256 要求 TLS');
        const bytes = fingerprint.replace(/:/g, '').match(/../g);
        n.tls.certificate_sha256 = [btoa(bytes.map(byte => String.fromCharCode(parseInt(byte, 16))).join(''))];
      }
      if (q.get('obfs')) n.obfs = { type: q.get('obfs'), password: q.get('obfs-password') || '' };
      if (q.get('upmbps')) n.up_mbps = Number(q.get('upmbps'));
      if (q.get('downmbps')) n.down_mbps = Number(q.get('downmbps'));
    }
    if (type === 'tuic') {
      n.congestion_control = q.get('congestion_control') || 'cubic';
      n.udp_relay_mode = q.get('udp_relay_mode') || 'native';
    }
  }
  return clean(n);
}
function extras(q, defaultTLS = false, xhttp = false) {
  const n = {}, security = q.get('security') || (defaultTLS ? 'tls' : 'none');
  if (!['none', 'tls', 'reality', ''].includes(security)) fail('不支持此 TLS security');
  if (security === 'tls' || security === 'reality') {
    n.tls = { enabled: true, insecure: bool(q.get('allowInsecure') || q.get('insecure') || q.get('allow_insecure')) };
    if (q.get('sni') || q.get('peer') || q.get('host')) n.tls.server_name = q.get('sni') || q.get('peer') || q.get('host');
    if (q.get('alpn')) n.tls.alpn = q.get('alpn').split(',');
    if (q.get('fp')) n.tls.utls = { enabled: true, fingerprint: q.get('fp') };
    if (security === 'reality') {
      n.tls.reality = { enabled: true, public_key: q.get('pbk') || '', short_id: q.get('sid') || '' };
      const hybrid = q.get('support-x25519mlkem768');
      if (hybrid !== null) n.tls.reality.support_x25519mlkem768 = hybrid === 'true' || hybrid === '1';
      n.tls.utls ||= { enabled: true, fingerprint: 'chrome' };
    }
  }
  const type = q.get('type') || 'tcp';
  if (type === 'ws') {
    const pathURL = new URL(q.get('path') || '/', 'https://placeholder.invalid');
    n.transport = { type: 'ws', path: pathURL.pathname + pathURL.search };
    if (pathURL.searchParams.has('ed')) {
      n.transport.max_early_data = Number(pathURL.searchParams.get('ed'));
      if (!Number.isInteger(n.transport.max_early_data) || n.transport.max_early_data < 0) fail('WebSocket ed 无效');
      n.transport.early_data_header_name = 'Sec-WebSocket-Protocol';
      pathURL.searchParams.delete('ed'); n.transport.path = pathURL.pathname + pathURL.search;
    }
    if (q.get('host')) n.transport.headers = { Host: q.get('host') };
  } else if (type === 'httpupgrade' || xhttp) {
    n.transport = { type, path: q.get('path') || '/' };
    if (q.get('host')) n.transport.host = q.get('host');
    if (xhttp && q.has('mode')) {
      const mode = q.get('mode');
      if (!['auto', 'packet-up', 'stream-up', 'stream-one'].includes(mode)) fail('节点 XHTTP mode 无效');
      n.transport.mode = mode;
    }
    if (xhttp && q.has('extra')) {
      let extra;
      try { extra = JSON.parse(q.get('extra')); }
      catch { fail('节点 XHTTP extra 必须是 JSON 对象'); }
      if (!extra || typeof extra !== 'object' || Array.isArray(extra)) fail('节点 XHTTP extra 必须是 JSON 对象');
      n.transport.extra = extra;
    }
  } else if (type === 'grpc') n.transport = { type: 'grpc', service_name: q.get('serviceName') || '' };
  else if (type !== 'tcp') fail(`暂不支持传输方式 ${type}`);
  return n;
}
export function fromClash(p) {
  keys(p, 'name type server port uuid password cipher alterId cipher flow tls servername sni skip-cert-verify alpn client-fingerprint reality-opts network ws-opts grpc-opts udp packet-encoding up down obfs obfs-password congestion-controller udp-relay-mode', 'Clash 节点');
  const n = { type: p.type === 'ss' ? 'shadowsocks' : p.type, tag: p.name, server: p.server, server_port: p.port };
  if (p.uuid) n.uuid = p.uuid;
  if (p.password !== undefined) n.password = String(p.password);
  if (p.type === 'ss') n.method = p.cipher;
  if (p.type === 'vmess') { n.security = p.cipher || 'auto'; n.alter_id = p.alterId || 0; }
  if (p.flow) n.flow = p.flow;
  if (p['packet-encoding']) n.packet_encoding = p['packet-encoding'];
  if (p.tls || ['trojan', 'hysteria2', 'tuic'].includes(p.type) || p['reality-opts']) {
    n.tls = { enabled: true, insecure: !!p['skip-cert-verify'] };
    if (p.servername || p.sni) n.tls.server_name = p.servername || p.sni;
    if (p.alpn) n.tls.alpn = p.alpn;
    if (p['client-fingerprint']) n.tls.utls = { enabled: true, fingerprint: p['client-fingerprint'] };
    if (p['reality-opts']) {
      const reality = p['reality-opts'];
      keys(reality, 'public-key short-id support-x25519mlkem768', 'Reality');
      n.tls.reality = { enabled: true, public_key: reality['public-key'], short_id: reality['short-id'] || '' };
      if (Object.hasOwn(reality, 'support-x25519mlkem768')) n.tls.reality.support_x25519mlkem768 = reality['support-x25519mlkem768'];
    }
  }
  if (p.network === 'ws') {
    const w = p['ws-opts'] || {}; keys(w, 'path headers max-early-data early-data-header-name', 'Clash WebSocket');
    n.transport = { type: 'ws', path: w.path || '/' };
    if (w.headers) n.transport.headers = w.headers;
    if (w['max-early-data']) { n.transport.max_early_data = w['max-early-data']; n.transport.early_data_header_name = w['early-data-header-name'] || 'Sec-WebSocket-Protocol'; }
  } else if (p.network === 'grpc') { keys(p['grpc-opts'] || {}, 'grpc-service-name', 'Clash gRPC'); n.transport = { type: 'grpc', service_name: p['grpc-opts']?.['grpc-service-name'] || '' }; }
  else if (p.network && p.network !== 'tcp') fail(`不支持 Clash 传输 ${p.network}`);
  if (p.obfs) n.obfs = { type: p.obfs, password: p['obfs-password'] || '' };
  if (p.up) n.up_mbps = Number(p.up);
  if (p.down) n.down_mbps = Number(p.down);
  if (p['congestion-controller']) n.congestion_control = p['congestion-controller'];
  if (p['udp-relay-mode']) n.udp_relay_mode = p['udp-relay-mode'];
  if (p.udp === false) n.network = 'tcp';
  return fromSingbox(n);
}
export function fromSingbox(n) {
  keys(n, 'type tag server server_port server_ports uuid password method security alter_id flow network packet_encoding tls transport obfs up_mbps down_mbps congestion_control udp_relay_mode', 'Sing-box 节点');
  if (!['vless', 'vmess', 'trojan', 'shadowsocks', 'hysteria2', 'tuic'].includes(n.type)) fail(`暂不支持节点协议 ${n.type}`);
  if (n.tls) {
    keys(n.tls, 'enabled server_name insecure alpn utls reality certificate_sha256', 'TLS');
    if (n.tls.utls) keys(n.tls.utls, 'enabled fingerprint', 'uTLS');
    if (n.tls.reality) {
      keys(n.tls.reality, 'enabled public_key short_id support_x25519mlkem768', 'Reality');
      if (Object.hasOwn(n.tls.reality, 'support_x25519mlkem768') &&
        (typeof n.tls.reality.support_x25519mlkem768 !== 'boolean' || !n.tls.reality.enabled)) {
        fail('Reality support-x25519mlkem768 必须是布尔值');
      }
    }
  }
  if (n.transport) {
    const fields = {
      ws: 'type path headers max_early_data early_data_header_name',
      grpc: 'type service_name',
      httpupgrade: 'type host path headers'
    };
    if (!Object.hasOwn(fields, n.transport.type)) fail('暂不支持此传输方式');
    keys(n.transport, fields[n.transport.type], 'Transport');
  }
  if (n.obfs) keys(n.obfs, 'type password', 'Hysteria2 obfs');
  return clean(structuredClone(n));
}
function clashNodes(data) {
  const proxies = data.proxies;
  if (!proxies.some(p => p.type === 'wireguard')) return proxies.map(fromClash);
  const tunnel = proxies.find(p => p.type === 'wireguard');
  const entry = proxies.find(p => p.type === 'vless' && p.name === tunnel['dialer-proxy']);
  if (proxies.length !== 2 || !entry || !tunnel.name || tunnel.name === entry.name ||
      !data.rules?.includes('IP-CIDR6,::/0,' + tunnel.name)) {
    fail('Clash 仅支持 VLESS 前置的双节点 WireGuard IPv6 分流配置');
  }
  keys(tunnel, 'name type server port private-key public-key ipv6 udp dialer-proxy mtu allowed-ips persistent-keepalive', 'Clash WireGuard');
  if (!tunnel.server || !Number.isInteger(tunnel.port) || tunnel.port < 1 || tunnel.port > 65535 ||
      !tunnel.ipv6 || !['private-key', 'public-key'].every(key => /^[A-Za-z0-9+/]{43}=$/.test(tunnel[key])) ||
      !Array.isArray(tunnel['allowed-ips']) || tunnel['allowed-ips'].join(',') !== '::/0') {
    fail('Clash WireGuard 地址、端口、密钥或 IPv6 路由无效');
  }
  const node = fromClash(entry);
  const { name, 'dialer-proxy': dialer, ...settings } = tunnel;
  return [{ ...node, ipv6Tunnel: settings }];
}

export function parseSubscription(text, depth = 0) {
  text = text.trim();
  if (!text) fail('订阅内容为空');
  if (depth > 1) fail('无法识别订阅内容');
  let nodes;
  if (text.startsWith('{') || text.startsWith('[') || /(^|\n)\s*proxies\s*:/.test(text)) {
    const doc = parseDocument(text, { uniqueKeys: true });
    if (doc.errors.length) fail('JSON/YAML 解析失败');
    const data = doc.toJS({ maxAliasCount: 50 });
    if (Array.isArray(data?.proxies)) nodes = clashNodes(data);
    else if (Array.isArray(data?.outbounds)) nodes = data.outbounds.filter(n => !['direct', 'block', 'dns', 'selector', 'urltest'].includes(n.type)).map(fromSingbox);
    else fail('订阅缺少 proxies 或 outbounds；不支持仅含远程 provider 的配置');
  } else if (text.includes('://')) {
    nodes = text.split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith('#')).map(parseURI);
  } else return parseSubscription(decode64(text.replace(/\s/g, '')), depth + 1);
  if (!nodes.length) fail('订阅没有可用节点');
  return nodes;
}
export function uniqueNodes(nodes) {
  const seen = new Set(), names = new Set(['PROXY', 'AUTO', 'DIRECT', 'REJECT']);
  const stable = v => Array.isArray(v) ? v.map(stable) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, stable(v[k])])) : v;
  return nodes.filter(n => { const { tag, ...data } = n; const key = JSON.stringify(stable(data)); if (seen.has(key)) return false; seen.add(key); return true; }).map(n => {
    const base = n.tag.replace(/[\r\n,=\[\]"'|;#]/g, '_').trim() || 'Node';
    let tag = base, i = 2; while (names.has(tag)) tag = `${base} (${i++})`; names.add(tag);
    return { ...n, tag };
  });
}

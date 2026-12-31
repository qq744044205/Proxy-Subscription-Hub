import {editor} from './page.js';
import {aliases,outputFor,select} from './outputs.js';
import {warpSource,looksLikeWarp,readWarp} from './warp-profile.js';
import { parseURI,decode64,parseSubscription, uniqueNodes } from './nodes.js';


const DEFAULT_LINK = '';
const MAX_BYTES = 2 * 1024 * 1024;
const formats = { ...aliases, singbox: 'singbox', sb: 'singbox', clash: 'clash', meta: 'clash', mihomo: 'clash', surge: 'surge', quanx: 'quanx', loon: 'loon', b64: 'base64', base64: 'base64' };
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export function targetFormat(url, ua = '') {
  const target = url.searchParams.get('target')?.toLowerCase();
  if (target && target!=='auto') { if (!Object.hasOwn(formats,target)) throw new Error('未知 target 参数'); return formats[target]; }
  // 显式格式优先于 UA，包括没有 User-Agent 的请求。
  if (url.searchParams.has('base64') || url.searchParams.has('b64')) return 'base64';
  for (const [key, value] of Object.entries(formats)) if (url.searchParams.has(key)) return value;
  ua = ua.toLowerCase();
  if (/sing-box|singbox/.test(ua)) return 'singbox';
  if (/clash|mihomo|meta/.test(ua)) return 'clash';
  if (/surge/.test(ua)) return 'surge';
  if (/quantumult/.test(ua)) return 'quanx';
  if (/loon/.test(ua)) return 'loon';
  return 'base64';
}
export async function limitedText(response, limit = MAX_BYTES) {
  if (Number(response.headers.get('content-length')) > limit) throw new Error('内容超过大小限制');
  if (!response.body) return '';
  const reader = response.body.getReader(), chunks = []; let length = 0;
  try {
    for (;;) { const { done, value } = await reader.read(); if (done) break; length += value.byteLength; if (length > limit) throw new Error('内容超过大小限制'); chunks.push(value); }
  } catch (error) { await reader.cancel().catch(() => {}); throw error; }
  finally { reader.releaseLock(); }
  const bytes = new Uint8Array(length); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}
async function getSource(link, origin, fetcher) {
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 12000);
  try {
    let url = new URL(link);
    for (let hops = 0; hops < 5; hops++) {
      if (!['https:', 'http:'].includes(url.protocol) || url.origin === origin || url.username || url.password) throw new Error('订阅地址或重定向目标无效');
      url.hash = '';
      const response = await fetcher(url.toString(), { headers: { 'User-Agent': 'v2rayN/Local-Workers-SUB', Accept: 'text/plain, application/json, application/yaml' }, redirect: 'manual', signal: controller.signal });
      if ([301, 302, 303, 307, 308].includes(response.status)) {
        await response.body?.cancel();
        const next = response.headers.get('location'); if (!next) throw new Error('订阅重定向缺少地址'); url = new URL(next, url); continue;
      }
      if (!response.ok) throw new Error(`订阅源 HTTP ${response.status}`);
      return await limitedText(response);
    }
    throw new Error('订阅重定向次数过多');
  } catch (e) {
    if (controller.signal.aborted) throw new Error('订阅源超时（12 秒）');
    // 不将 URL、密码、令牌或运行时异常原文写入响应或日志。
    if (/^(订阅|内容)/.test(e.message)) throw e;
    throw new Error('订阅源请求失败');
  } finally { clearTimeout(timer); }
}
function safeParse(text, label) {
  try { return parseSubscription(text); }
  catch (e) {
    const message = /^(不支持|暂不支持|节点|订阅|无法识别|Base64|JSON\/YAML|Clash|Sing-box|TLS|Transport|Reality|VMess|Shadowsocks|Vision|WebSocket)/.test(e.message) ? e.message : '内容解析失败，请检查订阅格式和节点参数';
    throw new Error(`${label}: ${message}`);
  }
}
export async function collect(main, extra, origin, fetcher = fetch, emptySources = null, warp = null) {
  const log=warp?.log||[]
  function parseLines(text,label){
    try{return safeParse(text,label)}catch(err){
      if(!warp)throw err
      if(!text.includes('://')&&!/^\s*[\[{]/.test(text)){
        try{text=decode64(text.replace(/\s/g,''))}catch{}
      }
      if(!text.includes('://')||/^\s*[\[{]/.test(text)||/^\s*proxies\s*:/m.test(text))throw err
      const good=[]
      let bad=0
      for(const line of text.split(/\r?\n/)){
        if(!line.trim()||line.trim().startsWith('#'))continue
        try{good.push(parseURI(line.trim()))}catch{bad++}
      }
      if(bad)log.push(label+' · 无效或不支持的行 '+bad)
      if(!good.length)throw err
      return good
    }
  }
  function consume(text,prefix,index,known=false) {
    if (!warp || (!known && !looksLikeWarp(text))) return false;
    if(warp.target!=='clash'){warp.skipped.push(index);return true;}
    try {
      const profile=readWarp(text,prefix,index);
      warp.profiles.push(profile);log.push('来源 '+index+' · WARP 前置 '+profile.carriers.length+' / 落地 '+profile.exits.length);
      warp.count+=profile.carriers.length+profile.exits.length;
    } catch { log.push('来源 '+index+' · WARP 解析失败');warp.skipped.push(index); warp.errors.push(index+'-parse'); }
    return true;
  }
  const nodes = [], links = [];
  for (const content of [main, extra]) {
    if (!content?.trim() || consume(content,"",0)) continue;
    if (/^\s*[\[{]/.test(content) || /(^|\n)\s*proxies\s*:/.test(content)) nodes.push(...safeParse(content, '内联配置'));
    else {
      const entries = content.split(/\r?\n/).map(x => x.trim()).filter(x => x && !x.startsWith('#'));
      const raw = [];
      for (const entry of entries) /^https?:\/\//i.test(entry) ? links.push(entry) : raw.push(entry);
      if(raw.length)try{nodes.push(...parseLines(raw.join('\n'),'内联节点'))}catch(e){if(!warp||!links.length)throw e;log.push('内联节点无法解析')}
    }
  }
  const sources = [...new Set(links)];
  if (sources.length > 16) throw new Error('订阅源不能超过 16 个');
  let bytes = 0;
  for (let start = 0; start < sources.length; start += 4) {
    const results = await Promise.allSettled(sources.slice(start, start + 4).map(async (source, i) => {
      const label = `订阅源 ${start + i + 1}`;
      if(warp && warp.target!=='clash' && warpSource(source)) return {omit:true};
      const hash = source.indexOf('#');
      let prefix = '';
      if (hash !== -1) {
        try { prefix = decodeURIComponent(source.slice(hash + 1)).trim(); }
        catch { throw new Error(`${label}: 名称前缀编码无效`); }
      }
      try {
        const endpoint=source.split('#')[0];
        if(warp && warpSource(source)){
          const load=()=>getSource(endpoint,origin,(url,opts)=>fetcher(url,{...opts,headers:{...opts.headers,'User-Agent':'mihomo'}}));
          try { return {text:await load(),prefix}; }
          catch(e){ if(!/超时|请求失败|HTTP 5\d\d/.test(e.message)) throw e; return {text:await load(),prefix}; }
        }
        const cache=warp?.cache
        let key,previous
        if(cache)try{
          key='fallback:'+await formProof(warp.secret,endpoint)
          previous=JSON.parse(await cache.get(key))
        }catch{}
        try{
          const text=await getSource(source,origin,fetcher)
          return {text,prefix,key,previous}
        }catch(e){
          if(previous?.text && Date.now()-previous.time<86400000 && /超时|请求失败|HTTP (429|5\d\d)/.test(e.message))
            return {text:previous.text,prefix,stale:previous.time}
          throw e
        }
      }
      catch (e) { throw new Error(`${label}: ${e.message}`); }
    }));
    for (let i = 0; i < results.length; i++) {
      const result = results[i], index=start+i+1;
      const known=warp && warpSource(sources[index-1]);
      if (result.status === 'rejected') {
        log.push('来源 '+index+' · '+result.reason.message)
        if(warp&&!known&&!/地址|重定向/.test(result.reason.message)){warp.failed.push(index);continue}
        if(known){warp.skipped.push(index);warp.errors.push(index+'-request');continue;}
        throw result.reason;
      }
      if(result.value.omit){warp.skipped.push(index);continue;}
      const { text, prefix } = result.value;
      bytes += new TextEncoder().encode(text).length;
      if (bytes > 8 * MAX_BYTES) throw new Error('订阅总大小超过 16 MiB');
      if(consume(text,prefix,index,known))continue;
      let parsed;
      try { parsed = parseLines(text, `订阅源 ${start + i + 1}`); }
      catch(e) {
        if(!warp)throw e
        log.push('来源 '+index+' · 空订阅或格式不支持')
        warp.failed.push(index)
        if(!emptySources||!e.message.endsWith(': 订阅没有可用节点'))continue;
        emptySources.push(start+i+1);
        continue;
      }
      const {key,previous,stale}=result.value
      if(stale)warp.stale.push(index)
      log.push('来源 '+index+' · '+new URL(sources[index-1]).hostname+' · '+(/^\s*[\[{]/.test(text)?'JSON':/^\s*proxies\s*:/m.test(text)?'YAML':text.includes('://')?'URI':'Base64')+' · '+parsed.length+(stale?' · 回退 '+new Date(stale).toISOString():' · 实时'))
      if(key && warp.ctx && (!previous?.time||Date.now()-previous.time>21600000))
        warp.ctx.waitUntil(warp.cache.put(key,JSON.stringify({time:Date.now(),text}),{expirationTtl:86400}).catch(()=>{}))
      for (const node of parsed) {
        if (prefix) node.tag = `${prefix}-${node.tag}`;
        nodes.push(node);
      }
    }
    if (nodes.length > 5000) throw new Error('节点数量不能超过 5000');
  }
  if((warp?.count||0)+nodes.length>5000)throw new Error('节点数量不能超过 5000');
  if(warp?.preview&&!nodes.length&&!warp.count){warp.before=0;return []}
  if(!nodes.length && !warp?.count && warp?.skipped.length)throw new Error('订阅没有兼容节点，请检查 WARP 来源并使用 Mihomo/Clash 格式');
  if (!nodes.length && !warp?.count) throw new Error('未配置节点，请填写 LINK 或在 KV 编辑页保存订阅');
  if (nodes.length > 5000) throw new Error('节点数量不能超过 5000');
  if(warp)warp.before=nodes.length;
  return uniqueNodes(nodes);
}
async function readMain(env) {
  if (!env.KV) return env.LINK ?? DEFAULT_LINK;
  const current = await env.KV.get('LINK.txt');
  return current ?? await env.KV.get('/LINK.txt') ?? env.LINK ?? DEFAULT_LINK;
}
async function formProof(token, origin) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(token), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`kv-save:${origin}`))), b => b.toString(16).padStart(2, '0')).join('');
}
function response(body, status = 200, headers = {}) { return new Response(body, { status, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...headers } }); }
async function notify(env, request, event) {
  if (!env.TGTOKEN || !env.TGID) return;
  try { await fetch(`https://api.telegram.org/bot${env.TGTOKEN}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: env.TGID, text: `${env.SUBNAME || '多客户端代理节点订阅汇聚中心'} ${event}\nIP: ${request.headers.get('CF-Connecting-IP') || 'unknown'}` }), signal: AbortSignal.timeout(5000) }); } catch { /* 通知失败不阻断订阅 */ }
}
export default {
  async fetch(request, env = {}, ctx) {
    const url = new URL(request.url), token = String(env.TOKEN || ''), name = env.SUBNAME || '多客户端代理节点订阅汇聚中心';
    const guest = env.GUESTTOKEN;
    try {
      if (!token || !guest || token===guest) return response('请设置不同的 TOKEN 和 GUESTTOKEN',503);
      const supplied = url.searchParams.get('token');
      const admin = supplied === token || decodeURIComponent(url.pathname) === `/${token}`;
      // Retired private format must never fall through to a guest or admin subscription.
      if (url.searchParams.get('target') === 'warp') return response('Not found', 404);
      const authorized = admin || supplied === guest;
      const schedule = event => { const job = notify(env, request, event); if (ctx?.waitUntil) ctx.waitUntil(job); };
      if (!authorized) {
        if (String(env.TG) === '1') schedule('异常访问');
        if (env.URL302) return Response.redirect(env.URL302, 302);
        if (env.URL) {
          const destination = new URL(env.URL); if (!['https:', 'http:'].includes(destination.protocol)) return response('URL 配置无效', 500);
          const upstream = await fetch(destination, { signal: AbortSignal.timeout(10000) });
          return response(await limitedText(upstream), upstream.status, { 'content-type': upstream.headers.get('content-type') || 'text/html' });
        }
        return response('<!doctype html><title>Welcome to nginx!</title><h1>Welcome to nginx!</h1>', 200, { 'content-type': 'text/html; charset=utf-8' });
      }
      if (!['GET', 'POST'].includes(request.method)) return response('Method not allowed', 405, { Allow: 'GET, POST' });
      let preview=null;
      if (request.method === 'POST') {
        if (!admin) return response('访客订阅不能编辑', 403);
        if (!env.KV) return response('未绑定 KV 空间', 400);
        let content = await limitedText(request);
        const form = request.headers.get('content-type')?.includes('application/x-www-form-urlencoded');
        const origin = request.headers.get('origin');
        if (form) {
          const fields = new URLSearchParams(content);
          if (fields.get('csrf') !== await formProof(token, url.origin)) return response('保存验证失效，请重新打开编辑页后再保存（先复制保留填写的内容）', 403);
          content = fields.get('content') || '';if(fields.get('action')==='preview')preview=content;
        } else if (origin && origin !== url.origin) return response('禁止跨站保存', 403);
        if(preview===null){await env.KV.put('LINK.txt', content);
        schedule('保存订阅');
        if (form) return response('保存成功', 303, { Location: `${url.origin}/${encodeURIComponent(token)}` });
        return response('保存成功');}
      }
      const main = preview??await readMain(env);
      if (preview===null && env.KV && admin && /mozilla/i.test(request.headers.get('user-agent') || '') && !url.search) {
        const nonce=crypto.randomUUID();const html = editor(main, url, guest, name,nonce,escapeHTML).replace('<form method="post">', `<form method="post"><input type="hidden" name="csrf" value="${await formProof(token, url.origin)}">`);
        return response(html, 200, { 'content-type': 'text/html; charset=utf-8', 'content-security-policy': "default-src 'none'; script-src 'nonce-"+nonce+"'; connect-src 'self'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'", 'referrer-policy': 'same-origin' });
      }
      const target = preview!==null?"clash":targetFormat(url, request.headers.get('user-agent') || '');
      // A pasted link to this same private profile would recursively fetch this Worker.
      const sourceMain = main.split(/\r?\n/).filter(line => {
        if (!/^https?:\/\//i.test(line.trim())) return true;
        try {
          const ref = new URL(line.trim());
          return !(ref.origin === url.origin && ref.pathname === '/' && ref.searchParams.get('target') === 'warp');
        } catch { return true; }
      }).join('\n');
      const emptySources = target==='base64' || (['clash','singbox'].includes(target) && (looksLikeWarp(sourceMain) || sourceMain.split(/\r?\n/).some(warpSource))) ? [] : null;
      const warp={target,preview:preview!==null,failed:[],log:[],stale:[],cache:env.KV,secret:token,ctx:preview===null?ctx:null,profiles:[],skipped:[],errors:[],count:0};
      const nodes = await collect(sourceMain, [env.LINKSUB, env.WARP].filter(Boolean).join('\n'), url.origin, fetch, emptySources, warp);
      if(preview!==null){
        const stats={}
        for(const id of new Set(Object.values(formats))){
          const {count,reasons}=select(nodes,id,warp)
          stats[id]={count,reasons}
        }
        const names=nodes.map(n=>n.type+' · '+n.tag)
        for(const p of warp.profiles)for(const n of [...p.carriers,...p.exits])names.push(n.type+' · '+n.name)
        return response(JSON.stringify({stats,names,time:Date.now(),total:nodes.length,duplicates:warp.before-nodes.length,warp:warp.count,sources:warp.log}),200,{'content-type':'application/json'})
      }
      const output=outputFor(nodes,target,warp)
      schedule('获取订阅 '+target+' '+output.count)
      return response(output.body, 200, { 'content-type': `${output.type}; charset=utf-8`, 'profile-update-interval': String(Math.max(1, Number(env.SUBUPTIME) || 6)), 'content-disposition': `attachment; filename*=UTF-8''${encodeURIComponent(name)}.${output.type === 'application/json' ? 'json' : output.type === 'text/yaml' ? 'yaml' : 'txt'}`,
        'x-subscription-count':String(output.count),
        ...(warp.failed.length?{'x-subscription-failed':warp.failed.join(',')}:{}),
        ...(warp.stale.length?{'x-subscription-fallback':warp.stale.join(',')}:{}),
        ...(warp.errors.length ? {'x-subscription-warp-errors':warp.errors.join(',')} : {}),
        ...(warp.count ? {'x-subscription-warp-nodes':String(warp.count)} : {}),
        ...(warp.skipped.length ? {'x-subscription-skipped-warp':warp.skipped.join(',')} : {}),
        ...(output.skippedOrdinary ? {'x-subscription-skipped-ordinary':String(output.skippedOrdinary)} : {}),
        ...(emptySources?.length ? {'x-subscription-empty-sources':emptySources.join(',')} : {}),
        ...(output.skippedTunnels ? { 'x-subscription-skipped-wireguard': String(output.skippedTunnels) } : {}),
        ...(output.skippedRealityHybrid ? { 'x-subscription-skipped-reality-hybrid': String(output.skippedRealityHybrid) } : {}),
        ...(output.skippedXhttp ? { 'x-subscription-skipped-xhttp': String(output.skippedXhttp) } : {}) });
    } catch (e) {
      const message = e instanceof Error ? e.message : '订阅处理失败';
      // 无效 URL 等平台错误可能含凭据，不能原样展示。
      const safe = /^(节点|订阅|内联|未配置|未知|内容|不支持|暂不支持|Clash|Sing-box|Surge|Loon|Quantumult|Base64|URI|此文本|singbox|clash|surge|loon|quanx|base64)/.test(message) ? message : '订阅处理失败，请检查源格式和 Worker 环境配置';
      return response(JSON.stringify({ error: safe }), 422, { 'content-type': 'application/json; charset=utf-8' });
    }
  }
};


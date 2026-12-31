import {render,toClash,toURI,capability} from './render.js'
import {renderWarp} from './warp-profile.js'
import {stringify} from 'yaml'
export const aliases={v2rayn:'base64',v2rayng:'base64',shadowrocket:'base64',hiddify:'base64',flclash:'clash',mihomo:'clash',raw:'raw',provider:'provider',outbounds:'outbounds',xray:'xray'}
function xray(n){
 const t=n.transport,s=n.tls
 if(n.type!=='vless'||n.network||n.packet_encoding||s?.reality||s?.insecure||n.flow||t&&(!['ws','httpupgrade'].includes(t.type)||t.max_early_data||Object.keys(t.headers||{}).some(k=>k!=='Host')))throw Error('仅支持普通 VLESS TCP、WS、HTTPUpgrade')
 const streamSettings={network:t?.type||'tcp',security:s?.enabled?'tls':'none'}
 if(s?.enabled)streamSettings.tlsSettings={serverName:s.server_name,fingerprint:s.utls?.fingerprint,alpn:s.alpn}
 if(t)streamSettings[t.type+'Settings']={path:t.path,host:t.host||t.headers?.Host}
 return {protocol:'vless',tag:n.tag,settings:{address:n.server,port:n.server_port,id:n.uuid,encryption:'none'},streamSettings}
}
export function select(nodes,target,w){
 const reasons={}, ok=[]
 function skip(reason,k=1){reasons[reason]=(reasons[reason]||0)+k}
 for(const n of nodes){
  try{
   if(['base64','raw'].includes(target)){capability(n,'base64');toURI(n)}
   else if(['clash','provider'].includes(target))toClash(n)
   else if(n.tls?.certificate_sha256)throw Error('证书固定')
   else if(['singbox','outbounds'].includes(target)){
    if(n.transport?.type==='xhttp')throw Error('XHTTP')
    if(n.tls?.reality?.support_x25519mlkem768!==undefined)throw Error('Reality 混合握手')
   }else if(target==='xray')xray(n)
   else render([n],target)
   ok.push(n)
  }catch(e){skip(e.message.slice(0,85))}
 }
 if(target!=='clash'&&w.count)skip('WARP 需完整 Mihomo',w.count)
 return {ok,reasons,count:ok.length+(target==='clash'?w.count+ok.filter(n=>n.ipv6Tunnel).length:0)}
}
export function outputFor(nodes,target,w){
 const {ok,reasons,count}=select(nodes,target,w)
 if(!count&&reasons.XHTTP)throw Error("Sing-box 不支持 XHTTP/XMUX，请使用 target=base64");
 if(!count)throw Error('订阅没有兼容节点 '+Object.keys(reasons).join(' / ').slice(0,160))
 const plain=ok.map(({ipv6Tunnel,...n})=>n)
 let out
 if(target==='clash'&&w.count)out=renderWarp(ok,w.profiles)
 else if(target==='provider')out={body:stringify({proxies:ok.map(toClash)}),type:'text/yaml'}
 else if(target==='raw')out={body:ok.map(toURI).join('\n'),type:'text/plain'}
 else if(target==='xray'||target==='outbounds'){
  const config=target==='xray'?{inbounds:[{listen:'127.0.0.1',port:10808,protocol:'socks',settings:{udp:true}}],outbounds:ok.map(xray)}:{outbounds:plain}
  out={body:JSON.stringify(config),type:'application/json'}
 }else out=render(ok,target)
 return {...out,count,skippedOrdinary:nodes.length-ok.length,skippedXhttp:reasons.XHTTP,skippedRealityHybrid:reasons['Reality 混合握手']}
}

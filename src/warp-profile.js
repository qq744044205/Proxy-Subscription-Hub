import {parse,stringify} from 'yaml';
import {render,toClash} from './render.js';

// Recognize WARP.yaml links without storing a particular account or token.
export function warpSource(source) {
  try {
    const u=new URL(source);
    return u.protocol==='https:' && u.hostname.startsWith('warp.') && u.pathname==='/sub' && u.searchParams.has('token');
  } catch { return false; }
}
export function looksLikeWarp(text) {
  return /^proxies\s*:/m.test(text) && /\btype:\s*["']?masque\b/m.test(text);
}
const allowed=new Set(('name type server port ip ipv6 network uri sni private-key public-key congestion-controller ip-stack handshake-timeout mtu udp remote-dns-resolve dns peers amnezia-wg-option proto dev cipher data-ciphers auth ca cert key ping ping-restart dialer-proxy').split(' '));
export function readWarp(text,prefix,index) {
  const doc=parse(text,{maxAliasCount:0,uniqueKeys:true});
  if(!Array.isArray(doc?.proxies)||!doc.proxies.length||doc.proxies.length>1000) throw Error('profile');
  const carriers=[],exits=[];
  for(const p of doc.proxies){
    if(!p?.name||typeof p.name!=='string'||!['wireguard','masque','openvpn'].includes(p.type))throw Error('type');
    const node=Object.fromEntries(Object.entries(p).filter(([k])=>allowed.has(k)));
    if(p.type==='openvpn'){
      if(![p.ca,p.cert,p.key].every(t=>typeof t==='string'&&t.startsWith('-----BEGIN ')))throw Error('inline certificates required');
      if(!p['dialer-proxy']) throw Error('missing carrier');
      exits.push(node);
    } else {
      if(p['dialer-proxy']||!p['private-key']||!p.ip)throw Error('carrier');
      carriers.push(node);
    }
  }
  if(!carriers.length)throw Error('empty');
  for(const name of new Set(exits.map(n=>n['dialer-proxy']))){
    const group=doc['proxy-groups']?.find(g=>g.name===name);
    if(!group?.proxies?.some(v=>carriers.some(p=>p.name===v)))throw Error('unknown carrier');
  }
  return {carriers,exits,label:prefix||'WARP '+index};
}

// Rebuild only the carrier and exit selectors. Never import upstream rules or listeners.
export function renderWarp(nodes,profiles) {
  const compatible=nodes.filter(n=>{try{toClash(n);return true;}catch{return false;}});
  if(!compatible.length && !profiles.length)throw Error('订阅没有可用的 Mihomo 节点');
  const c=compatible.length ? parse(render(compatible,'clash').body) :
    {'mixed-port':7890,'allow-lan':false,mode:'rule',proxies:[],'proxy-groups':[{name:'PROXY',type:'select',proxies:[]}],rules:['MATCH,PROXY']};
  const groups=c['proxy-groups'], menu=groups[0].proxies;
  const used=new Set(['DIRECT','REJECT',...groups.map(g=>g.name),...c.proxies.map(p=>p.name)]);
  function unique(s){
    const base=s.replace(/[\x00-\x1f,]/g,'_').trim();
    let name=base,i=1;
    while(used.has(name))name=base+' ('+(++i)+')';
    used.add(name);return name;
  }
  for(const {label,carriers,exits} of profiles){
    const front=unique(label+' 前置选择'), names=[];
    for(const p of carriers){
      const name=unique(label+' '+p.name);
      c.proxies.push({...p,name});names.push(name);
    }
    const auto=unique(label+' 自动选择');
    groups.push({name:front,type:'select',proxies:[auto,...names]},
      {name:auto,type:'url-test',proxies:names,url:'https://www.gstatic.com/generate_204',interval:600,lazy:true});
    menu.push(front);
    if(exits.length){
      const landing=unique(label+' 落地选择'), options=[front];
      for(const p of exits){
        const name=unique(label+' '+p.name);
        c.proxies.push({...p,name,'dialer-proxy':front});options.push(name);
      }
      groups.push({name:landing,type:'select',proxies:options});menu.push(landing);
    }
  }
  return {body:stringify(c,{lineWidth:0,aliasDuplicateObjects:false}),type:'text/yaml',skippedOrdinary:nodes.length-compatible.length};
}


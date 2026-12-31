import js from './dashboard.generated.js'
import {aliases} from './outputs.js'
export function editor(content,url,guest,name,nonce,esc){
 const groups={'Windows':['v2rayN','Mihomo','Xray'],'Android 与跨平台':['v2rayNG','FlClash','Hiddify','singbox'],'iOS 与 macOS':['Shadowrocket','Surge','QuanX','Loon'],'通用与配置片段':['Auto','Base64','Raw','Clash','Provider','Outbounds']}
 const notes={surge:'Salamander 需 Mac 6.4.3+，不输出上行带宽提示',auto:'按客户端识别',base64:'节点分享链接编码',clash:'完整配置 · 包含可用 WARP',provider:'Clash 节点列表',outbounds:'sing-box 出站片段',xray:'VLESS 子集 · 本地 10808',raw:'明文节点列表',singbox:'完整配置 · TUN'}
 const cards=Object.entries(groups).map(([title,list])=>'<h3>'+title+'</h3><section>'+list.map(label=>{
 const id=label.toLowerCase(),t=aliases[id]||id
 const link=new URL('/',url);link.searchParams.set('token',guest);link.searchParams.set('target',id)
 return '<article data-t="'+t+'"><a href="'+esc(link)+'">'+label+'</a><button>复制</button><button data-q="1">扫码</button><small>'+(notes[t]||'兼容节点配置')+'</small></article>'
 }).join('')+'</section>').join('')
 return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(name)}</title>
<style>body{background:#f4f7fa;color:#162f41;font:15px/1.65 system-ui;margin:36px auto;padding:0 5%;max-width:1080px}h1{letter-spacing:-1px}h2{margin-top:38px}h3,p,small{color:#516578}textarea,article,dialog,details{background:white;border:1px solid #d7e1e9;border-radius:14px;padding:16px}textarea{width:100%;box-sizing:border-box;height:270px;white-space:pre;line-height:2}button{background:#e1f2ef;color:#00695e;border:0;border-radius:7px;padding:8px 12px;font-weight:bold;cursor:pointer}form button{padding:12px 22px;margin:10px 8px 0 0}form button:first-of-type{background:#00695e;color:white}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:12px}article{display:flex;align-items:center;gap:7px;flex-wrap:wrap}small{width:100%;overflow-wrap:anywhere}a{color:#104863;font-size:17px;font-weight:bold;margin-right:auto}pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:290px;overflow:auto}dialog{text-align:center}dialog::backdrop{background:#13293399}svg{max-width:75vw;height:auto}summary{cursor:pointer}</style>
<h1>${esc(name)} · 订阅中心</h1><p>每行一个节点或订阅网址，可在网址后加 #名称。完整 Clash YAML 或 sing-box JSON 请单独粘贴。</p>
<form method="post"><textarea name="content" spellcheck="false">${esc(content)}</textarea><button>保存订阅</button><button type="button" id="check">检测与预览</button></form>
<pre id="msg">预览不会保存。下方链接始终读取已保存的来源。</pre><details><summary>节点名称与协议</summary><pre id="names"></pre></details>
<h2>访客订阅</h2><p>点击名称下载，复制或扫码导入。地址含访问凭据，请勿转发。WARP 前置和落地组请使用 Mihomo、Clash 或 FlClash。各客户端实际支持的协议可能不同。</p>
${cards}<dialog><b id="label"></b><div id="img"></div><button>关闭</button></dialog><script nonce="${nonce}">${js}</script></html>`
}



import qr from 'qrcode-generator'
const $=s=>document.querySelector(s),form=$('form'),msg=$('#msg'),box=$('dialog')
document.querySelectorAll('article button').forEach(b=>b.onclick=async()=>{
 const a=b.parentElement.querySelector('a')
 if(b.dataset.q){
  const code=qr(0,'M')
  code.addData(a.href);code.make()
  $('#img').innerHTML=code.createSvgTag(4,16)
  $('#label').textContent=a.textContent+' · 仅供本人扫码'
  box.showModal()
 }else{
  try{await navigator.clipboard.writeText(a.href);b.textContent='已复制';setTimeout(()=>b.textContent='复制',1600)}
  catch{prompt('复制访客地址',a.href)}
 }
})
$('dialog button').onclick=()=>box.close()
$('#check').onclick=async e=>{
 const btn=e.currentTarget
 btn.disabled=true;msg.textContent='正在检测来源，请稍候…'
 try{
  const body=new URLSearchParams(new FormData(form))
  body.set('action','preview')
  const r=await fetch(location.pathname,{method:'POST',body})
  if(!r.ok)throw Error()
  const d=await r.json()
  msg.textContent=new Date(d.time).toLocaleString()+' · 普通节点 '+d.total+' · 去重 '+d.duplicates+' · WARP '+d.warp+'\n'+d.sources.join('\n')
  $('#names').textContent=d.names.join('\n')
  for(const a of document.querySelectorAll('article')){
   const f=d.stats[a.dataset.t]
   if(f)a.querySelector('small').textContent=f.count+' 条  '+Object.entries(f.reasons).map(([k,v])=>k+' ×'+v).join(' · ')
  }
 }catch{msg.textContent='检测失败，请检查来源、格式或重新打开本页。未保存更改。'}
 finally{btn.disabled=false}
}

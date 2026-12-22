'use strict';
const paths={
book:'M12 7C9 4 5 4 2 5v15c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 2v14',
folder:'M3 8h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Zm0 0V6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 0 1 6 0c0 2-3 2-3 4.2M12 17v.15',
basket:'m8.5 4-4 6m11-6 4 6M2 10h20l-2.1 9.2a2 2 0 0 1-2 1.5H6a2 2 0 0 1-2-1.5L2 10ZM9.5 14v3m5-3v3',
trash:'M3 6h18M9 6V4q0-1 1-1h4q1 0 1 1v2m-10 0 1 14q0 1 1.5 1h9Q18 21 18 20l1-14m-9 4v7m4-7v7',
plus:'M5 12h14M12 5v14',minus:'M5 12h14',up:'m6 15 6-6 6 6',down:'m6 9 6 6 6-6',left:'m15 6-6 6 6 6',right:'m9 6 6 6-6 6',arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7 7-7-7 7-7',
close:'M6 6l12 12M6 18 18 6',check:'m4 12 5 5L20 6',list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
toc:'M3 4h18v16H3zM9 4v16M13 9h4M13 13h4',collapse:'m7 8 5-5 5 5m-10 8 5 5 5-5',
file:'M14 2H6q-2 0-2 2v16q0 2 2 2h12q2 0 2-2V8Zm0 0v6h6M8 12h8m-8 4h6',
layers:'M2 7l10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
dice:'M8 2.6 20 6a2 2 0 0 1 1.4 2.5L18 20a2 2 0 0 1-2.4 1.4L4 18a2 2 0 0 1-1.4-2.5L6 4a2 2 0 0 1 2-1.4ZM9 7.5l.15.04m2.8 4.45.15.05m2.9 4.4.15.05m1.5-6.7.15.05M7 14.2l.15.06',
zoom:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5M7.4 10h6.2m-3.1-3v6',
jump:'M9 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-4M13 3h8v8m-11 3L21 3',
crop:'M8 3H5q-2 0-2 2v3m13-5h3q2 0 2 2v3M3 16v3q0 2 2 2h3m8 0h3q2 0 2-2v-3M12 8v8m-4-4h8',
download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
print:'M6 8V3h12v5M6 17H3q-1 0-1-1v-6q0-2 2-2h16q2 0 2 2v6q0 1-1 1h-3M6 14h12v7H6zM17 11h1',
save:'M5 3h12l4 4v12q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Zm2 0v6h9V3M7 21v-8h10v8',
drag:'M9 5h.01M15 5h.01M9 12h.01M15 12h.01M9 19h.01M15 19h.01',
edit:'m15 5 4 4M4 20l4.5-1L21 6.5 17.5 3 5 15.5 4 20Zm9 0h8',
eye:'M2 12C7 3 17 3 22 12 17 21 7 21 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
filter:'M3 5h18M6 12h12m-9 7h6',tag:'M3 3h9l10 10-9 9L3 12V3Zm5 5v.1',
settings:'M4 6h4m4 0h8M4 18h8m4 0h4M10 4v4m4 8v4M4 12h9m4 0h3m-5-2v4',
reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',pdf:'M14 2H6q-2 0-2 2v16q0 2 2 2h12q2 0 2-2V8Zm0 0v6h6m-8 3v7m-3-3 3 3 3-3'
};
function icon(name,size=18){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(name==='drag'?3.5:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon,19));

;
'use strict';
// 所有排版尺寸均为毫米。同一份坐标同时用于网页预览、打印和 PDF。
const mmToPx=96/25.4;
// 每档先收紧留白与题间距，仍放不下才等比缩放该页的题图。
const paperModes=[
 {gap:5, name:'省纸',minGap:3,inlineGap:2,sep:3,zoom:.85,extra:3},
 {gap:16,name:'标准',minGap:10,inlineGap:4,sep:4,zoom:.90,extra:12},
 {gap:30,name:'宽松',minGap:24,inlineGap:19,sep:5,zoom:.96,extra:15}
];
function paginate(questions,settings){
 const mode=paperModes.find(m=>m.gap===settings.gap)||paperModes[1];
 const top=i=>i===0?(settings.withName?41:31):17,bottom=276;
 const source=settings.withSource?5:0;
 const rows=questions.map(q=>{
  const fixed=settings.spaces?.[q.id];
  const inline=['填空题','判断题','选择题'].includes(q.type)||
   (q.type==='操作题'&&q.h>70&&!q.crop);
  const scale=Math.min(.404,170/q.w),height=q.h*scale;
  // 明确需要现场作图时按纸面尺寸留足底限。教师手调始终优先。
  const drawing=q.drawingMm||0;
  const gap=fixed??Math.max(mode.gap,drawing);
  const minGap=fixed??Math.max(inline?mode.inlineGap:mode.minGap,drawing);
  const weight=fixed!=null ? 0 : drawing ? 0 : inline ? .35 : 1;
  return {q,scale,height,gap,minGap,weight};
 });
 // best[i] 是从第 i 题到全卷末尾的最优分页。只允许在两道题之间断页。
 // 先选总页数最少的方案，再尽量排匀各页，避免一小题独占一页。
 const best=new Array(rows.length+1);
 best[rows.length]={pages:0,cost:0};
 for(let i=rows.length-1;i>=0;i--){
  const available=bottom-top(i);
  let ideal=0,tight=0,minimum=0,weight=0;
  for(let j=i;j<rows.length;j++){
   const r=rows[j],height=Math.max(6,r.height),minGap=Math.max(source,r.minGap);
   ideal+=height+Math.max(source,r.gap)+(j===i?0:6);
   tight+=height+minGap+(j===i?0:mode.sep);
   minimum+=Math.max(6,r.height*mode.zoom)+minGap+(j===i?0:mode.sep);
   weight+=r.weight;
   // 超过整页的长材料单独适配，其他题目遵守该档的最小缩放比例。
   if(minimum>available&&j>i)break;
   const next=best[j+1],pages=1+next.pages;
   if(best[i]&&pages>best[i].pages)continue;
   const slack=Math.max(0,(available-ideal)/available);
   const squeeze=ideal<=available?0:Math.min(1,(ideal-available)/(ideal-tight||1));
   const zoom=tight<=available?1:minimum>available?(available-minGap)/r.height:
     1-(1-mode.zoom)*(tight-available)/(tight-minimum);
   const orphan=j===i&&slack>.12?8*slack:0;
   const cost=next.cost+orphan+12*slack**2+.4*squeeze**2+100*(1-zoom)**2;
   if(!best[i]||pages<best[i].pages||cost<best[i].cost){
    const extra=weight?Math.min(mode.extra,Math.max(0,available-ideal)/weight):0;
    best[i]={end:j+1,pages,cost,zoom,squeeze,extra};
   }
  }
 }
 const pages=[];
 for(let i=0;i<rows.length;){
  const {end,zoom,squeeze,extra}=best[i],page=[];
  let y=top(i);
  for(let j=i;j<end;j++){
   const {q,scale,height,gap:target,minGap,weight}=rows[j];
   const w=q.w*scale*zoom,h=height*zoom;
   const gap=target-(target-minGap)*squeeze+weight*extra;
   page.push({id:q.id,q,n:j+1,x:24,y,w,h,gap});
   y+=Math.max(6,h)+Math.max(source,gap)+6-(6-mode.sep)*squeeze;
  }
  pages.push(page);i=end;
 }
 return pages;
}
function layout(pages,pageIndex,p){
 const items=pages[pageIndex],out=[];
 function text(t,x,y,size,weight=400,align='left',color='#16181f',family='sans'){out.push({kind:'text',t,x,y,size,weight,align,color,family})}
 function line(x,y,w,h=.18,color='#c2c5cc'){out.push({kind:'line',x,y,w,h,color})}
 const title=p.title.trim()||commonTitle;
 if(!pageIndex){
  text(title,105,15.3,Math.min(7.3,172/Array.from(title).length),700,'center');
  if(p.withName){
   ['班级','姓名','日期','得分'].forEach((t,i)=>{const x=18+i*45;text(t,x,29,3.85,400,'left','#3b3c44');line(x+11,31.1,28,.18,'#64656c')});
  }
  line(14,p.withName?35.6:24.8,182,.38,'#30323c');
 }else{
  text(title,14,9,Math.min(3.2,129/title.length),500,'left','#74767e');
  text('六年级数学  ·  上册',196,9,3.1,400,'right','#74767e');
  line(14,12.4,182);
 }
 for(const it of items){
  const {n,x,y,w,h,q}=it;
  text(n+'.',21.6,y+(q.anchor?q.anchor*w/q.w:2.8),n>99?3.9:4.7,650,'right','#1a1a21','serif');
  out.push({kind:'img',x,y,w,h,q:q.id,alt:q.title});
  if(p.withSource)text(q.crop?'教材'+pName(q.page):label(q),194,y+h+3.3,2.85,400,'right','#696c74');
 }
 line(14,281,182);
 text('人教版数学六年级上册  ·  仅供个人学习使用',14,286,2.75,400,'left','#81828c');
 text('第 '+(pageIndex+1)+' 页  /  共 '+pages.length+' 页',196,286,3,400,'right','#656771');
 return out;
}
const fontStack=family=>family==='serif'?'Georgia, "Times New Roman", serif':'"PingFang SC","Microsoft YaHei",Arial,sans-serif';
function onPaper(item){
 const {kind,x,y,w,h,t,size,align,weight,color,family,q,alt}=item;
 const pos='left:'+x+'mm;top:'+y+'mm;';
 if(kind==='text'){
 const offset=align==='center'?-50:align==='right'?-100:0;
 return `<span style="${pos}color:${color};font-size:${size}mm;font-weight:${weight};font-family:${esc(fontStack(family))};transform:translate(${offset}%,-50%)">${esc(t)}</span>`
 }
 const box=pos+'width:'+w+'mm;height:'+h+'mm;';
 if(kind==='line')return '<i style="'+box+'background:'+color+'"></i>';
 return `<img style="${box}" data-print="${q}" alt="${esc(alt)}">`;
}
let latest=[],readySheets=Promise.resolve(),renderSeq=0;
function sizePaper(){
 const container=$('#sheets'); if(!container)return;
 const scale=container.clientWidth/(210*mmToPx);
 $$('.sheet-outer',container).forEach(el=>{el.style.height=(297*mmToPx*scale)+'px';$('.sheet',el).style.transform='scale('+scale+')'})
}
window.addEventListener('resize',sizePaper);
function showPageCounts(sheets){
 // 每一档都按当前选题及手调留白计算，标出的页数与切换后的预览一致。
 $$('[data-gap]').forEach(btn=>{
  const gap=Number(btn.dataset.gap),on=gap===prefs.gap;
  const count=on?sheets.length:paginate(chosen,{...prefs,gap}).length;
  btn.setAttribute('aria-pressed',String(on));
  btn.classList.toggle('active',on);
  $('small',btn).textContent=count+' 页';
 });
 $('#resetSpaces').hidden=!chosen.some(q=>prefs.spaces[q.id]!=null);
 const map=$('#pageMap'),scroll=map.scrollTop;
 map.innerHTML=sheets.map((sheet,i)=>`<button data-sheet="${i}" title="查看第 ${i+1} 页">第${i+1}页<b>${sheet.length} 题</b></button>`).join('');
 map.scrollTop=scroll;
}
function spaceControls({q,y,h,gap,n}){
 const mm=Math.round(gap*10)/10;
 return `<div class="room" data-room="${mm}" style="top:${y+h}mm;height:${Math.max(gap,6)}mm"><span>第 ${n} 题留白 ${mm} mm</span>${small('qspace',q.id+':-5','minus','减少第 '+n+' 题留白','',mm<=0)}${small('qspace',q.id+':5','plus','增加第 '+n+' 题留白','',mm>=90)}</div>`;
}
function updatePaper(){
 const view=$('#sheets');if(!view)return;
 const sheets=paginate(chosen,prefs),seq=++renderSeq;
 latest=sheets.map((_,i)=>layout(sheets,i,prefs));
 $('#paperInfo').textContent=chosen.length+' 道题 · '+sheets.length+' 页 A4';
 showPageCounts(sheets);
 view.classList.toggle('has-source',prefs.withSource);
 view.innerHTML=latest.map((ops,i)=>`<div class="sheet-outer"><section class="sheet" aria-label="试卷第 ${i+1} 页">${ops.map(onPaper).join('')}
 ${sheets[i].map(spaceControls).join('')}</section></div>`).join('');
 sizePaper();
 const imgs=$$('[data-print]',view);
 readySheets=Promise.all(imgs.map(async el=>{
  el.src=await bitmap(item(el.dataset.print));
  if(seq===renderSeq)await el.decode();
 })).then(()=>true).catch(()=>{if(seq===renderSeq)toast('题图未加载完整，请重新生成');return false});
}
function renderEditor(top=true){
 const scroll=$('.reorder',other)?.scrollTop||0;
 view('edit');
 other.innerHTML=`<div class="editor-head"><button class="return" data-act="home">${icon('back')}返回选题</button><h1>试卷预览</h1><span id="paperInfo" role="status"></span>
 <div class="export-btns"><button class="btn" data-act="save">${icon('save',17)}${editing?'保存修改':'保存试卷'}</button>${editing?'<button class="save-as" data-act="saveAs">另存一份</button>':''}
 <button class="btn" data-act="print">${icon('print',17)}打印</button>
 <button class="btn primary" data-act="download">${icon('download',17)}下载 PDF</button></div></div>
 <div class="editor"><aside class="panel adjust">
 <div class="paper-options"><h2>${icon('settings')}试卷设置</h2>
 <label class="field">试卷标题<input id="paperTitle" maxlength="36" value="${esc(prefs.title)}" placeholder="${commonTitle}"></label>
 <div class="field"><div class="layout-label">自动排版<button id="resetSpaces" hidden>重置单题留白</button></div>
 <div class="gap-options" role="group" aria-label="排版与答题空间">${paperModes.map(m=>`<button class="btn" data-gap="${m.gap}">${m.name}<small></small></button>`).join('')}</div>
 <div id="pageMap" aria-label="各页题数，点击跳转"></div></div>
 <div class="field-inline"><label><input type="checkbox" id="withName" ${prefs.withName?'checked':''}>姓名栏</label><label><input type="checkbox" id="withSource" ${prefs.withSource?'checked':''}>标注出处</label></div>
 <p class="hint">用题目下方的 − / ＋ 单独调整答题空间。</p></div>
 <div class="edit-heading"><b>题目顺序</b><small>拖动或点箭头调序</small></div>
 <div class="reorder">${chosen.map((q,i)=>row(q,i,true)).join('')}</div></aside>
 <div id="sheets"></div></div>`;
 $('#paperTitle').oninput=e=>{prefs.title=e.target.value;persist();updatePaper()};
 ['withName','withSource'].forEach(k=>$('#'+k).onchange=e=>{prefs[k]=e.target.checked;persist();updatePaper()});
 $$('[data-gap]').forEach(el=>el.onclick=()=>{prefs.gap=+el.dataset.gap;persist();updatePaper()});
 $('#resetSpaces').onclick=()=>{prefs.spaces={};persist();updatePaper()};
 $('#pageMap').onclick=e=>{
  const btn=e.target.closest('[data-sheet]');
  if(btn)$$('.sheet-outer')[Number(btn.dataset.sheet)].scrollIntoView({block:'start'});
 };
 $('.reorder').scrollTop=scroll;
 updatePaper();if(top)window.scrollTo(0,0)
}
async function printPaper(){
 if(!(await readySheets)){toast('有题图加载失败，请检查网络后重试');return}
 await document.fonts.ready;
 const orig=document.title;
 document.title=prefs.title.trim()||commonTitle;
 window.print();document.title=orig;
}
function makePDF(title){
 const enc=new TextEncoder(), chunks=[],offset=[0],kids=[];let pos=0;
 function put(s){const a=typeof s==='string'?enc.encode(s):s;chunks.push(a);pos+=a.length}
 function obj(n,s){offset[n]=pos;put(n+' 0 obj\n'+s+'\nendobj\n')}
 put('%PDF-1.4\n%ΩΩ\n');
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 const hex='FEFF'+title.split('').map(c=>c.charCodeAt(0).toString(16).padStart(4,'0')).join('');
 obj(3,'<< /Title <'+hex+'> /Creator (Shiti) >>');
 return {
  add(data,w,h){
   const id=4+kids.length*3;kids.push(id+' 0 R');
   obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.2756 841.8898] /Resources << /XObject << /I '+(id+2)+' 0 R >> >> /Contents '+(id+1)+' 0 R >>');
   const cmds='q 595.2756 0 0 841.8898 0 0 cm /I Do Q\n';
   obj(id+1,'<< /Length '+cmds.length+' >>\nstream\n'+cmds+'endstream');
   offset[id+2]=pos;
   put((id+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+data.length+' >>\nstream\n');
   put(data);put('\nendstream\nendobj\n');
  },
  finish(){
   obj(2,'<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.join(' ')+'] >>');
   const start=pos;put('xref\n0 '+offset.length+'\n0000000000 65535 f \n');
   for(let i=1;i<offset.length;i++)put(String(offset[i]).padStart(10,'0')+' 00000 n \n');
   put('trailer\n<< /Size '+offset.length+' /Root 1 0 R /Info 3 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
   return new Blob(chunks,{type:'application/pdf'});
  }
 }
}
async function exportPdf(){
 const title=prefs.title.trim()||commonTitle;
 popup('正在生成 PDF','<p class="confirm" id="progress">正在读取原题…</p>','busy');
 try{
  if(!(await readySheets))throw Error('缺少题图');
  await document.fonts.ready;
  const out=makePDF(title),c=document.createElement('canvas'),dpi=300;
  c.width=Math.round(210*dpi/25.4);c.height=Math.round(297*dpi/25.4);
  const ctx=c.getContext('2d',{alpha:false});
  ctx.scale(c.width/210,c.height/297);ctx.imageSmoothingQuality='high';
  for(let i=0;i<latest.length;i++){
   $('#progress').textContent='正在排版第 '+(i+1)+' 页，共 '+latest.length+' 页';
   ctx.fillStyle='white';ctx.fillRect(0,0,210,297);
   for(const m of latest[i]){
    if(m.kind==='img'){const img=$('[data-print="'+m.q+'"]');ctx.drawImage(img,m.x,m.y,m.w,m.h)}
    else if(m.kind==='line'){ctx.fillStyle=m.color;ctx.fillRect(m.x,m.y,m.w,m.h)}
    else {ctx.fillStyle=m.color;ctx.font=m.weight+' '+(m.size*10)+'px '+fontStack(m.family);ctx.textAlign=m.align;ctx.textBaseline='middle';ctx.save();ctx.scale(.1,.1);ctx.fillText(m.t,m.x*10,m.y*10);ctx.restore()}
   }
   const jpg=await new Promise(res=>c.toBlob(res,'image/jpeg',.95));out.add(new Uint8Array(await jpg.arrayBuffer()),c.width,c.height)
  }
  c.width=1;c.height=1;
  const url=URL.createObjectURL(out.finish()),a=document.createElement('a');a.href=url;
  a.download=title.replace(/[\\/:*?"<>|]/g,'_')+'.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),90000);modal.close();toast('PDF 已生成，共 '+latest.length+' 页')
 }catch(error){modal.close();console.error(error);toast('未能生成 PDF，请尝试从打印窗口另存为 PDF')}
}

;
'use strict';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const {units,qs}=window.BOOK, byId=new Map(qs.map(q=>[q.id,q]));
const isExample=q=>q.section==='例题',examples=qs.filter(isExample);
const exampleGroups=[{i:-1,title:'全部例题',count:examples.length},...units.map(([,tag,title],i)=>({
 i,tag,title,count:examples.filter(q=>q.u===i).length
})).filter(group=>group.count)];
let exampleUnit=-1;
const maxPage=121, clamp=(v,a,b)=>Math.max(a,Math.min(v,b)), commonTitle='六年级上册数学练习卷';
const names=['封面','扉页','版权页','致同学','目录'];
const pName=n=>n<=0?names[n+4]:n===121?'封底':n===120?'空白页':n===119?'后记':'第 '+n+' 页';
const targets=units.map((_,u)=>{
 const all=qs.filter(q=>q.u===u);
 const keys=[...new Set(all.map(q=>q.section))].sort((a,b)=>order(a)-order(b));
 function order(key){return key.startsWith('练习')?0:key==='例题'?4:key==='做一做'?3:1}
 return keys.map(s=>({s,items:all.filter(q=>q.section===s)}));
});
const base={title:commonTitle,gap:16,withSource:false,withName:true,spaces:{}};
const key='shiti-pep6-2026-1';
let saved={};try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
const chosen=(saved.selected||[]).filter(q=>typeof q==='object'?q.crop:byId.has(q)).map(q=>typeof q==='object'?q:byId.get(q));
let papers=saved.papers||[], prefs={...base,...saved.prefs},editing=saved.editing||null;
let u=0, section='练习一', opened=new Set([0]), mode='list',page=3,query='',kind='',zoom=100,screen='home',cropMode=false,focusBox='',screenBefore='',scrollYBefore=0;
if(window.edition.isExamples())mode='examples';
let preview=null,drag=null,restoreFn=null,toastClock,bookFocus=0;
const modal=$('#modal'),stage=$('#stage'),basket=$('#basket'),toc=$('#toc'),search=$('#search'),other=$('#other');
const packed=()=>chosen.map(q=>q.crop?q:q.id);
const selected=id=>chosen.some(q=>q.id===id);
const item=id=>byId.get(id)||chosen.find(q=>q.id===id)||preview?.id===id&&preview;
const act=(name,val='')=>'data-act="'+name+'" data-v="'+esc(val)+'"';
const small=(name,val,ic,title,cls='',dis=false)=>`<button ${act(name,val)} title="${esc(title)}" aria-label="${esc(title)}" class="square ${cls}" ${dis?'disabled':''}>${icon(ic,17)}</button>`;
function persist(){
 try{localStorage.setItem(key,JSON.stringify({selected:packed(),prefs,papers,editing}));return true}
 catch{toast('浏览器无法保存，请先下载试卷');return false}
}
function toast(text,undo=null){
 clearTimeout(toastClock);restoreFn=undo;
 const box=$('#notice');box.innerHTML=icon('check',17)+esc(text)+(undo?'<button data-act="undo">撤销</button>':'');
 box.classList.add('on');toastClock=setTimeout(()=>box.classList.remove('on'),undo?4800:2400);
}
function popup(title,html,cls=''){
 modal.className=cls;modal.innerHTML=`<div class="modal-head"><h2>${esc(title)}</h2>${small('close','','close','关闭')}</div><div class="modal-content">${html}</div>`;
 if(!modal.open)modal.showModal();
}
function ask(title,text,label,fn){
 popup(title,`<p class="confirm">${esc(text)}</p><div class="footbtn"><button data-act="close" class="btn">取消</button><button class="btn primary" id="yesBtn">${esc(label)}</button></div>`);
 $('#yesBtn').onclick=()=>{modal.close();fn()};
}
const assets=new Map(), pending=new Map();
function art(id){
 if(assets.has(id))return Promise.resolve(assets.get(id));
 if(pending.has(id))return pending.get(id);
 const promise=window.edition.picture(id).then(src=>{
  if(id.startsWith('p')){
   const stale=[...assets.keys()].filter(k=>k.startsWith('p')).slice(0,-3);
   for(const k of stale){URL.revokeObjectURL(assets.get(k));assets.delete(k)}
  }
  assets.set(id,src);return src;
 }).finally(()=>pending.delete(id));
 pending.set(id,promise);
 return promise;
}
async function bitmap(q){
 if(!q.crop)return art(q.file);
 if(assets.has(q.id))return assets.get(q.id);
 const im=new Image(); im.src=await art('p'+(q.page+4));await im.decode();
 const [x,y,w,h]=q.crop, c=document.createElement('canvas');
 c.width=Math.round(im.naturalWidth*w);c.height=Math.round(im.naturalHeight*h);
 c.getContext('2d').drawImage(im,x*im.naturalWidth,y*im.naturalHeight,c.width,c.height,0,0,c.width,c.height);
 const url=c.toDataURL('image/png');assets.set(q.id,url);return url;
}
async function setPic(img,q){
 try{ const src=await bitmap(q);if(img.isConnected){img.src=src;img.classList.add('loaded')} }
 catch{img.alt='题图读取失败，请检查网络后刷新';img.classList.add('loaded')}
}
const lazy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){lazy.unobserve(e.target);setPic(e.target,item(e.target.dataset.pic))}}),{rootMargin:'700px 0px'});
const mark=(q)=>q.section==='例题'?'例 '+q.num:q.crop?'框选题':'第 '+q.num+' 题';
const short=(q)=>q.crop?'手动框选':q.section==='例题'?mark(q):q.section+' · '+mark(q);
const pRange=q=>q.page+(q.end?'–'+q.end:'');
const label=q=>short(q)+' · P'+pRange(q);
function unitOf(n){return Math.max(0,units.findLastIndex(a=>a[0]<=n))}
function normalize(v){return v.normalize('NFKC').replace(/[\s，,。.、]/g,'').toLowerCase()}
function pageQuery(){let r=query.match(/^(?:第\s*|[pP]\s*)?(\d{1,3})\s*页?$/);return r?+r[1]:null}
function filtered(){
 const pool=mode==='examples'?examples.filter(q=>exampleUnit===-1||q.u===exampleUnit):qs;
 if(query){
  const p=pageQuery();
  if(p!==null)return pool.filter(q=>q.boxes.some(b=>b[0]===p));
  const words=query.split(/\s+/).map(normalize);
  return pool.filter(q=>{const all=normalize([q.section,isExample(q)?'例'+q.num:'',units[q.u][1],units[q.u][2],q.type,q.title,q.tags.join(''),q.search].join(''));return words.every(s=>all.includes(s))});
 }
 if(mode==='examples')return pool;
 return qs.filter(q=>q.u===u&&(!section||q.section===section));
}
function pageItems(){return [...qs,...chosen.filter(q=>q.crop)].filter(q=>q.boxes.some(b=>b[0]===page))}
function visible(){return mode==='book'?pageItems():filtered().filter(q=>!kind||q.type===kind)}
function drawToc(){
 const top=toc.querySelector('.tree')?.scrollTop||0;
 if(mode==='examples'){
  toc.innerHTML=`<div class="bookhead"><div class="cover"><img src="${window.BOOK.cover}" alt=""></div>
  <div><strong>数学 六年级上册</strong><span>人教版 <em>·</em> 例题练习</span></div>${small('closePanel','','close','收起目录','side-close')}</div>
  <div class="toc-title"><b>按单元选例题</b></div>
  <div class="tree example-tree">${exampleGroups.map(g=>`<div class="branch ${g.i===exampleUnit?'current':''}"><div class="tree-line">
   <button class="unit" ${act('exampleUnit',g.i)} aria-pressed="${g.i===exampleUnit}">
    ${g.tag?`<span class="unit-id">${g.tag}</span>`:icon('layers',17)}${g.title}<small>${g.count}</small>
   </button></div></div>`).join('')}</div>
  <div class="source-line">${icon('book',14)}点页码可对照教材原页</div>`;
  $('.tree',toc).scrollTop=top;
  return;
 }
 toc.innerHTML=`<div class="bookhead"><button class="cover" ${act('goto',-4)} title="查看教材封面"><img src="${window.BOOK.cover}" alt="人教版数学六年级上册封面"></button>
 <div><strong>数学 六年级上册</strong><span>人教版 <em>·</em> 小学</span></div>${small('closePanel','','close','关闭目录','side-close')}</div>
 <div class="toc-title"><b>教材目录</b>${small('collapse','',opened.size?'collapse':'list',opened.size?'收起目录':'展开目录')}</div>
 <div class="tree">${units.map(([n,p,t],i)=>{
 const a=opened.has(i),is=!query&&u===i,practice=p==='综合实践';
 return `<div class="branch ${is?'current':''}"><div class="tree-line"><button ${act('unit',i)} class="unit" title="${p} · ${t}"><span class="unit-id ${practice?'project':''}">${practice?'实践':p.slice(0,4)}</span><span>${t}</span></button><button class="arrow" aria-label="${a?'收起':'展开'}${t}" aria-expanded="${a}" ${act('fold',i)}>${icon(a?'down':'right',15)}</button></div>
 ${a?'<div class="leaves">'+targets[i].map(({s,items},j)=>{
 const on=is&&section===s;return `<button ${act('section',i+'-'+j)} class="leaf ${on?'active':''}" ${on?'aria-current="true"':''}><span>${s}</span><small>${items.length}</small></button>`
 }).join('')+'</div>':''}</div>`
 }).join('')}</div>
 <div class="source-line">${icon('book',14)}人民教育出版社 · 仅供个人学习</div>`;
 $('.tree',toc).scrollTop=top;
}
function choice(q){
 const on=selected(q.id);
 return `<button class="pick${on?' picked':''}" ${act('toggle',q.id)} aria-pressed="${on}" aria-label="${on?'取消选择':'选入'}${esc(q.title)}">${icon(on?'check':'plus',16)}${on?'已选':'选入'}</button>`;
}
function card(q){
 const on=selected(q.id),ex=mode==='examples';
 const heading=ex?units[q.u][1]+' · '+mark(q):query||!section?short(q):mark(q);
 return `<article class="question panel${on?' selected':''}" data-question="${q.id}" ${act('toggle',q.id)}>
 <div class="meta"><strong>${heading}</strong><span class="type">${q.type==='其他'?'问答题':q.type}</span><button ${act('origin',q.id)} title="${ex?'教师查看原页讲解，解答不进试卷':'定位到教材原页'}" class="origin">P${pRange(q)} ${icon('jump',13)}</button><span class="spacer"></span>${small('zoomQ',q.id,'zoom','放大题目')}${choice(q)}</div>
 ${q.w>258?'<p class="mobile-title">'+esc(q.title)+'</p>':''}<div class="qbody"><img alt="${esc(q.title)}" data-pic="${q.id}" draggable="false" style="width:${q.w*1.54}px;aspect-ratio:${q.w}/${q.h}"></div>
 ${q.note?'<div class="inline-note">'+esc(q.note)+'</div>':''}</article>`
}
function hero(all){
 let title=units[u][2],tag=units[u][1],info;
 if(mode==='examples'){
  title='例题练习';tag='学生版';
  info=`<b>${all.length} 道例题</b><i></i>已去掉讲解和答案`;
 }else if(query){title='搜索结果';tag='全册';info=`“${esc(query)}” <i></i> ${all.length} 道题`}
 else{
 const a=all[0]?.page||units[u][0],b=all.at(-1)?.end||all.at(-1)?.page||a;
 const range=section?[a,b]:[units[u][0],(units[u+1]?.[0]||119)-1];
 info=`<b>${section||'单元全部'}</b><i></i>第 ${range[0]}${range[1]===range[0]?'':'–'+range[1]} 页<i></i>共 ${all.length} 道题`
 }
 return `<div class="hero"><div class="hero-copy"><h1>${title}<span>${tag}</span></h1><div class="desc">${info}</div></div><img src="geometry.svg" alt=""></div>`
}
function drawStage(top=false){
 syncNav();
 const ex=mode==='examples';
 lazy.disconnect();const all=filtered(),arr=visible(),types=[...new Set(all.map(q=>q.type))];
 const btns=ex?`<label class="filter example-filter"><select id="exampleUnit" aria-label="筛选例题单元">${exampleGroups.map(g=>`<option value="${g.i}" ${g.i===exampleUnit?'selected':''}>${g.title}</option>`).join('')}</select>${icon('down',14)}</label>`:
 `<div class="switch"><button ${act('mode','list')} class="${mode==='list'?'on':''}">${icon('list',17)}题目列表</button><button ${act('mode','book')} class="${mode==='book'?'on':''}">${icon('book',17)}教材原页</button></div>`;
 const select=`<button class="select-all" data-act="selectAll"></button>`;
 if(mode==='list'||ex){
 const p=pageQuery();
 stage.innerHTML=hero(all)+`<div class="tools">${btns}<div class="tools-r"><label class="filter"><select id="kind" aria-label="筛选题型"><option value="">全部题型</option>${types.map(t=>`<option ${kind===t?'selected':''} value="${t}">${t==='其他'?'问答题':t}</option>`).join('')}</select>${icon('down',14)}</label>${select}</div></div>
 ${query?`<div class="search-bar"><button data-act="resetSearch">${icon('back',16)}${ex?'清除搜索':'返回目录'}</button>${p!==null&&p<=121&&!ex?`<button ${act('goto',p)}>查看教材${pName(p)} ${icon('jump',14)}</button>`:''}</div>`:''}
 <div class="cards">${arr.map(card).join('')||'<div class="panel nothing">'+icon('search',32)+'<h3>没有找到匹配的题目</h3><p>试试其他关键词，或在教材原页中框选。</p><button class="btn" data-act="resetSearch">返回选题</button></div>'}</div>
 <div class="endline">${ex?'共 '+arr.length+' 道例题':query?arr.length+' 道匹配题目':nextSection()}</div>`;
 $$('[data-pic]',stage).forEach(el=>lazy.observe(el));
 }else{
 stage.innerHTML=`<div class="tools orig-tools">${btns}<div class="tools-r"><button class="btn crop-btn ${cropMode?'active':''}" data-act="crop">${icon('crop',16)}${cropMode?'取消框选':'手动框选'}</button>${select}</div></div>
 <section class="panel bookview"><div class="reader-bar">
 <div class="reader-nav">${small('prev','','left','上一页','',page<=-4)}
 <form id="pageform"><input id="pageNum" value="${page>0&&page<=119?page:pName(page)}" aria-label="跳转教材页码" inputmode="numeric" maxlength="3"><span> / 119</span></form>
 ${small('next','','right','下一页','',page>=maxPage)}</div>
 <div class="reader-tools">${small('scale','-25','minus','缩小','',zoom<=75)}<button data-act="fit" title="恢复默认大小">${zoom}%</button>${small('scale','25','plus','放大','',zoom>=225)}</div>
 </div><div class="reader-note">${cropMode?'在原页上拖出矩形，松开后确认题目范围。':arr.length?'点击框内选题 · 本页有 '+arr.length+' 道可选题目'+(arr.some(isExample)?' · 例题不含解答':''):'本页没有预设题目，可用「手动框选」取题。'}</div>
 <div class="paper-scroll"><div id="bookimg" class="${cropMode?'cropping':''}" style="width:${zoom}%"><img draggable="false" alt="数学教材${pName(page)}">${hotspots(arr)}<div class="marquee" hidden></div></div></div>
 <div class="page-foot"><button data-act="prev" ${page<=-4?'disabled':''}>${icon('left',16)}上一页</button><button data-act="jumpPage">${pName(page)}</button><button data-act="next" ${page>=maxPage?'disabled':''}>下一页${icon('right',16)}</button></div></section>`;
 const el=$('#bookimg img');setPic(el,{file:'p'+(page+4)});initCrop();
 $('#pageform').onsubmit=e=>{e.preventDefault();jumpValue($('#pageNum').value)};
 $('#pageNum').onfocus=e=>e.target.select();
 }
 updateSelection();
 if(top)window.scrollTo(0,0);
 if(focusBox&&mode==='book'){const id=focusBox;focusBox=''; requestAnimationFrame(()=>{const b=$('[data-hit="'+id+'"]'); if(b&&b.getBoundingClientRect().top>innerHeight*.68)b.scrollIntoView({block:'center'})})}
}
function nextSection(){
 const list=targets.flatMap((a,i)=>a.map(({s},j)=>({i,j,s}))),cur=list.findIndex(k=>k.i===u&&k.s===section);
 const next=cur>=0?list[cur+1]:list.find(k=>k.i===u+1);
 return next?`<button ${act('section',next.i+'-'+next.j)}>${next.i!==u?units[next.i][2]+' · ':''}${next.s} ${icon('arrow',16)}</button>`:'已到最后一组';
}
function hotspots(arr){
 return arr.map(q=>q.boxes.filter(b=>b[0]===page).map(([,l,t,r,b],i)=>`<button data-hit="${q.id}" ${act('toggle',q.id)} class="hot ${i?'continuation':''}" aria-label="${esc(q.title)}" title="${esc(label(q)+' '+q.title)}" style="left:${l}%;top:${t}%;width:${r-l}%;height:${b-t}%">${i?'':'<span></span>'}</button>`).join('')).join('');
}
function updateSelection(){
 const arr=visible(),all=arr.length>0&&arr.every(q=>selected(q.id)),btn=$('.select-all');
 if(btn){btn.disabled=!arr.length;btn.innerHTML=`<span class="cb ${all?'checked':''}">${all?icon('check',13):''}</span>${all?'取消全选':'全选'}`;btn.setAttribute('aria-pressed',all)}
 $$('[data-question]').forEach(el=>{
 const q=item(el.dataset.question),on=selected(q.id);
 if(on!==el.classList.contains('selected')){el.classList.toggle('selected',on);$('.pick',el).outerHTML=choice(q)}
 });
 $$('[data-hit]').forEach(el=>{const on=selected(el.dataset.hit);el.classList.toggle('selected',on);el.setAttribute('aria-pressed',on);if(el.firstElementChild)el.firstElementChild.innerHTML=icon(on?'check':'plus',13)});
}
function row(q,i,edit=false){
 return `<div class="row" data-row="${q.id}" draggable="true"><span class="grip" title="拖动排序">${icon('drag',16)}</span><span class="serial">${i+1}</span>
 <button class="row-title" ${act('zoomQ',q.id)} title="${esc(q.title)}"><b>${esc(q.title)}</b><small>${q.crop?pName(q.page)+' · 手动框选':label(q)}</small></button>
 <div class="row-move">${small('moveUp',q.id,'up','上移','',i===0)}${small('moveDown',q.id,'down','下移','',i===chosen.length-1)}</div>
 ${small('remove',q.id,'close','移除第 '+(i+1)+' 题','del',edit&&chosen.length===1)}</div>`
}
function drawBasket(end=false){
 const old=$('.basket-items',basket)?.scrollTop||0,n=chosen.length;
 const exampleCount=chosen.filter(isExample).length;
 basket.innerHTML=`<div class="basket-head"><h2>${icon('basket',21)}试题篮<span class="count">${n}</span></h2><button class="clear" data-act="clear" ${n?'':'disabled'}>${icon('trash',15)}清空</button>${small('closePanel','','close','收起试题篮','side-close')}</div>
 ${mode==='examples'&&exampleCount&&exampleCount<n?`<div class="mix-note">例题 ${exampleCount} 道，其他 ${n-exampleCount} 道<button data-act="onlyExamples">只留例题</button></div>`:''}
 ${n?`<div class="basket-items">${chosen.map((q,i)=>row(q,i)).join('')}</div><div class="basket-summary">已选 <b>${n}</b> 道题<span>预计 ${paginate(chosen,prefs).length} 页 A4</span></div>`:
 `<div class="empty"><img src="empty.svg" alt=""><b>还没有选题</b><p>点击题目，加入试题篮</p></div>`}
 <div class="basket-actions"><button class="btn random" data-act="random">${icon('dice',18)}随机选题</button>
 <button class="btn primary generate" data-act="generate" ${!n?'disabled':''}>生成试卷${icon('arrow',18)}</button></div>`;
 const list=$('.basket-items',basket);if(list)list.scrollTop=end?list.scrollHeight:old;
 $('#dock').innerHTML=`<button data-act="showToc">${icon('toc')}目录</button><button data-act="showBasket">${icon('basket')}试题篮 <b>${n}</b></button><button data-act="${n?'generate':'random'}" class="btn primary">${n?'生成试卷':'随机选题'} ${icon(n?'arrow':'dice',16)}</button>`;
}
function refresh(end=false,full=false){
 if(screen==='edit'){if(!chosen.length){goHome();return}renderEditor(false)}
 if(mode==='book'&&full)drawStage();else updateSelection();
 drawBasket(end);persist()
}
function toggle(q){
 if(!q)return;
 let i=chosen.indexOf(q),remove=i>=0;
 if(remove&&screen==='edit'&&chosen.length===1)return;
 if(remove)chosen.splice(i,1);else chosen.push(q);
 refresh(!remove,!!q.crop);
 if(modal.open)modal.close();
 if(remove&&q.crop)toast('已移除框选题',()=>{if(!selected(q.id)){chosen.splice(i,0,q);refresh(false,true)}})
}
function move(id,next){
 const i=chosen.findIndex(q=>q.id===id);
 if(i<0||i===next||next<0||next>=chosen.length)return;
 const [q]=chosen.splice(i,1);chosen.splice(next,0,q);refresh()
}
function openRandom(){
 const current=visible().filter(q=>!q.crop);
 const ex=mode==='examples'||(mode==='list'&&!query&&section==='例题');
 const all=ex?examples:qs,unit=all.filter(q=>q.u===u);
 const range=ex?[current,all]:[current,unit,all];
 const labels=ex?['当前列表的例题','全册例题']:['当前'+(mode==='book'?'页':query?'搜索结果':'列表'),units[u][2]+' · 整个单元','整册教材'];
 if(ex&&current.length===all.length){range.shift();labels.shift()}
 const count=list=>list.filter(q=>!selected(q.id)).length;
 const def=ex?0:query&&count(current)>0?0:count(unit)>=10?1:2;
 popup(ex?'随机选例题':'随机选题',`<div class="form-grid"><label>选题范围<select id="scope">${labels.map((t,i)=>`<option value="${i}" ${i===def?'selected':''}>${t}（还可选 ${count(range[i])} 题）</option>`).join('')}</select></label>
 <label>题型<select id="qtype"><option value="">全部题型</option>${[...new Set(all.map(q=>q.type))].map(t=>`<option value="${t}">${t==='其他'?'问答题':t}</option>`).join('')}</select></label>
 <label>新增题数</label><div class="num-row"><button class="btn" data-n="5">5 题</button><button class="btn" data-n="10">10 题</button><button class="btn" data-n="20">20 题</button><input type="number" min="1" id="randomCount" value="10" aria-label="自定义题数"></div>
 <p class="hint" id="hint"></p><button class="btn primary" id="sample">加入试题篮</button></div>`);
 const scope=$('#scope'),typ=$('#qtype'),amount=$('#randomCount'),add=$('#sample');
 const candidates=()=>range[+scope.value].filter(q=>!selected(q.id)&&(!typ.value||q.type===typ.value));
 function check(){
 const n=candidates().length,k=+amount.value;amount.max=n;
 add.disabled=!Number.isInteger(k)||k<=0||k>n;
 $('#hint').textContent=!n?'这个范围没有更多题目了，请换一个范围。':add.disabled?'请输入 1 到 '+n+' 之间的整数。':'可选 '+n+' 道，已自动排除篮中题目。';
 $$('[data-n]').forEach(btn=>{btn.disabled=+btn.dataset.n>n;btn.classList.toggle('active',+btn.dataset.n===k)});
 }
 $$('[data-n]').forEach(btn=>btn.onclick=()=>{amount.value=btn.dataset.n;check()});
 amount.oninput=check;scope.onchange=typ.onchange=()=>{amount.value=Math.max(1,Math.min(candidates().length,Number(amount.value)||10));check()};scope.onchange();
 add.onclick=()=>{
 const a=candidates(),n=+amount.value;
 if(n>a.length||n<1||!Number.isInteger(n))return;
 for(let i=0;i<n;i++){const j=i+Math.floor(Math.random()*(a.length-i));[a[i],a[j]]=[a[j],a[i]]}
 chosen.push(...a.slice(0,n));refresh(true);modal.close();closePanel();toast('已加入 '+n+' 道题，共 '+chosen.length+' 道')
 };
}
function enlarge(q,confirmCrop=false){
 preview=q;
 const title=confirmCrop?'确认框选范围':q.crop?'框选题 · '+pName(q.page):label(q);
 popup(title,`<div class="large-img"><img alt="${esc(q.title)}" style="width:${Math.min(innerWidth<670?Math.max(560,innerWidth-60):Math.min(893,innerWidth*.9-45),q.w*2.3)}px"></div>
 <div class="modal-actions">${confirmCrop?'<button class="btn" data-act="close">重新框选</button>':`<button class="btn" ${act('origin',q.id)}>${icon('book')}查看原页</button>`}
 <span class="spacer"></span>${small('picScale','-1','minus','缩小题图')}${small('picScale','1','plus','放大题图')}
 ${confirmCrop?'<button class="btn primary" data-act="addCrop">加入试题篮</button>':screen==='edit'?'':choice(q)}</div>`,'viewer');
 setPic($('.large-img img'),q);
}
function teacherPages(q){
 const pages=Array.from({length:(q.end||q.page)-q.page+1},(_,i)=>q.page+i);
 popup('教师对照 · 教材原页',`<p class="hint">原页含讲解。选题和打印时只使用学生版。</p>
 <div class="large-img">${pages.map(p=>`<img alt="教材第 ${p} 页" data-source="${p}" style="width:100%">`).join('')}</div>
 <div class="modal-actions"><button class="btn" data-act="close">返回例题</button>${choice(q)}</div>`,'viewer');
 $$('[data-source]',modal).forEach(im=>setPic(im,{file:'p'+(Number(im.dataset.source)+4)}));
}
function initCrop(){
 const book=$('#bookimg'),rect=$('.marquee',book);let start;
 function xy(e){const r=book.getBoundingClientRect();return [clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1)]}
 function box(e){const [a,b]=start,[c,d]=xy(e);return [Math.min(a,c),Math.min(b,d),Math.abs(a-c),Math.abs(b-d)]}
 book.onpointerdown=e=>{
 if(!cropMode||e.button!==0||!e.isPrimary)return;
 e.preventDefault();book.setPointerCapture(e.pointerId);start=xy(e);rect.hidden=false;book.onpointermove(e)
 };
 book.onpointermove=e=>{
 if(!start||!e.isPrimary)return;
 const [x,y,w,h]=box(e);
 Object.assign(rect.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'});
 };
 book.onpointercancel=()=>{start=null;rect.hidden=true};
 book.onpointerup=e=>{
 if(!start||!e.isPrimary)return;
 const [x,y,w,h]=box(e);book.onpointercancel();
 if(w<.025||h<.01){$('.reader-note').textContent='框选范围太小，请从题目的左上角拖到右下角。';return}
 const q={id:'c'+uid(),crop:[x,y,w,h],page,u:unitOf(page),w:521.575*w,h:737*h,boxes:[[page,x*100,y*100,(x+w)*100,(y+h)*100]],type:'框选题',section:'手动框选',title:'教材'+pName(page)+'框选题'};
 enlarge(q,true)
 };
}
function closePanel(){document.body.classList.remove('show-toc','show-basket')}
function resetSearch(){query=search.value='';kind='';$('.topbar').classList.remove('searching')}
function goUnit(i,s=''){
 u=i;section=s;opened=new Set([i]);resetSearch();zoom=100;cropMode=false;page=filtered()[0]?.page||units[i][0];
 if(!s)page=units[i][0];
 closePanel();drawToc();drawStage(true);
}
function goto(n,id=''){
 if(!Number.isInteger(n)||n< -4||n>maxPage)return;
 if(modal.open)modal.close();
 closePanel();resetSearch();mode='book';page=n;u=unitOf(n);cropMode=false;focusBox=id;opened=new Set([u]);
 const q=item(id)||pageItems().find(q=>!q.crop);
 section=q&&!q.crop?q.section:'';drawToc();drawStage(true)
}
function jumpValue(str){
 const n=str.trim()===''?NaN:Number(str);
 if(!Number.isInteger(n)||n<1||n>119){toast('请输入 1 到 119 的教材页码');return}
 goto(n)
}
function jumpDialog(){
 popup('跳转教材页',`<form class="form-grid" id="goForm"><label>输入书上印的页码<input required type="number" min="1" max="119" id="jumpNum" value="${clamp(page,1,119)}"></label><button class="primary btn">跳转</button></form>`);
 $('#goForm').onsubmit=e=>{e.preventDefault();jumpValue($('#jumpNum').value)}
}
function syncNav(){
 const ex=mode==='examples'&&screen==='home';
 if(screen==='home'&&location.protocol.startsWith('http')&&ex!==(window.edition.isExamples())){
  history.replaceState(null,'',window.edition.target(ex));
 }
 $('#selectNav').classList.toggle('active',screen==='home'&&!ex);
 $('#exampleNav').classList.toggle('active',ex);
 $('#libraryNav').classList.toggle('active',screen==='library');
 search.placeholder=ex?'搜索例题、知识点或页码':'搜索题目、知识点或页码';
 search.setAttribute('aria-label',ex?'搜索例题':'搜索全册题目');
 document.body.classList.toggle('in-examples',ex);
}
function showExamples(index=-1){
 mode='examples';exampleUnit=index;cropMode=false;
 resetSearch();scrollYBefore=0;goHome();
}
function view(s){
 if(s!==screen)$('#notice').classList.remove('on');closePanel();screen=s;
 $('#workspace').hidden=s!=='home';other.hidden=s==='home';syncNav();
 document.body.dataset.view=s;
 if(s==='home')other.innerHTML='';
 if(s!=='home')$('.topbar').classList.remove('searching')
}
function goHome(){
 if(modal.open)modal.close();view('home');drawToc();drawStage();drawBasket();window.scrollTo(0,scrollYBefore);persist();
}
const samples=[
 {id:'example10',items:'q4_1 q19_1 q23_2 q37_3 q42_3 q57_1 q66_5 q83_2 q85_1 q92_3'.split(' '),
  prefs:{...base,title:'六年级上册数学综合练习',spaces:{}},
  intro:'10 道题 · 2 页 A4 · 含数对、计算、图形和应用题'},
 {id:'example20',items:'q19_5 q19_7 q23_5 q24_2 q29_2 q37_2 q37_6 q42_1 q42_4 q42_6 q52_2 q58_4 q58_5 q66_3 q67_4 q83_5 q87_2 q92_1 q94_3 q94_8'.split(' '),
  prefs:{...base,title:'六年级上册数学单元复习',spaces:{}},
  intro:'20 道题 · 4 页 A4 · 分数乘除法、圆、百分数'}
];
function library(){
 if(screen==='home')scrollYBefore=window.scrollY;
 view('library');window.scrollTo(0,0);
 other.innerHTML=`<section class="library"><div class="lib-head"><h1>我的试卷</h1><button class="btn primary" data-act="home">${icon('book')}继续选题</button></div>
 <p>已保存 ${papers.length} 份 · 仅存储在当前浏览器</p>
 <div class="saved-list">${papers.map(p=>`<article class="saved panel"><div class="saved-icon">${icon('file',31)}</div><div><h3>${esc(p.prefs.title||commonTitle)}</h3><p>${p.items.length} 道题 · ${esc(p.at)}</p></div><div class="saved-btns"><button class="btn" ${act('restore',p.id)}>打开试卷</button>${small('deletePaper',p.id,'trash','删除试卷')}</div></article>`).join('')||'<div class="panel lib-intro"><img src="empty.svg" alt=""><div><b>还没有保存试卷</b><p>生成试卷后点击「保存试卷」，下次可以继续编辑。</p></div></div>'}</div>
 <h2 class="samples-title">可编辑样卷</h2><div class="samples">${samples.map((p,i)=>`<div class="panel sample"><span class="sample-flag">${p.items.length}<small>题</small></span><h3>${p.prefs.title}</h3><p>${p.intro}</p><button class="btn" ${act('restore',p.id)}>使用样卷 ${icon('arrow',15)}</button></div>`).join('')}</div></section>`
}
function savePaper(asNew=false){
 const id=!asNew&&editing?editing:uid();
 const rec={id,prefs:JSON.parse(JSON.stringify(prefs)),items:packed(),at:new Date().toLocaleString('zh-CN',{dateStyle:'medium',timeStyle:'short'})};
 papers=[rec,...papers.filter(p=>p.id!==id)];editing=id;
 if(persist()){toast('已保存到「我的试卷」');renderEditor(false)}
}
function restorePaper(id){
 const p=papers.find(a=>a.id===id)||samples.find(a=>a.id===id);
 function load(){chosen.splice(0,chosen.length,...p.items.map(x=>typeof x==='object'?x:byId.get(x)).filter(Boolean));prefs={...base,...p.prefs,spaces:{...p.prefs.spaces}};editing=p.intro?null:id;persist();renderEditor()}
 if(chosen.length&&(JSON.stringify(packed())!==JSON.stringify(p.items)||JSON.stringify(prefs)!==JSON.stringify(p.prefs))){
 const dirty=!papers.some(t=>JSON.stringify(t.items)===JSON.stringify(packed())&&JSON.stringify(t.prefs)===JSON.stringify(prefs));
 ask('切换试卷',dirty?'打开后，当前选题和排版会保存在「我的试卷」里，方便稍后继续编辑。':'打开后，试题篮将切换到你选择的这份试卷。','打开',()=>{
 if(dirty){const backup={id:uid(),items:packed(),prefs:JSON.parse(JSON.stringify(prefs)),at:'切换前自动保存 · '+new Date().toLocaleString('zh-CN',{dateStyle:'medium',timeStyle:'short'})};papers.unshift(backup);if(!persist())return}
 load()
 });
 }else load()
}
function help(){
 popup('使用帮助',`<div class="how"><h3>1　从课本里选题</h3><p>点目录里的练习，再点整道题即可选入。点第二次取消。搜索框可以输入“圆的面积”“利率”或页码。</p><h3>2　把例题当作练习</h3><p>点顶部「例题练习」，可按单元挑题、全选或随机抽题。学生卷保留题干和必要图表。点击页码能对照原书讲解，讲解和答案不会印到卷上。例题与普通题共用试题篮。</p><h3>3　从教材原页框选</h3><p>点击 P 页码看原页，方向键可以翻页。点选题框会带上配图和小问。想单独取一道小问，选择「手动框选」后拖出范围。手动框选会原样保留框内内容，请避开解答。</p><h3>4　排成 A4 试卷</h3><p>试题篮支持跨单元选题。拖动或点击上下箭头排序，再点「生成试卷」。网站会按题目顺序自动分页。预览中可查看「省纸」「标准」「宽松」各需多少页，点击各页题数可直接跳到该页。用题目下方的加减按钮调整答题空间，点「重置单题留白」可恢复自动分配。最后下载 PDF 或打印。</p><p class="hint">教材来源为人民教育出版社《数学》六年级上册，按 2022 年版课程标准修订。仅供个人学习使用。题篮与保存的试卷存于本浏览器，清理浏览数据前请下载 PDF。</p></div>`)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const name=b.dataset.act,v=b.dataset.v,id=item(v),num=+v;
 switch(name){
 case 'home':goHome();break;
 case 'browse':{
  if(mode==='examples'||screen==='home'){resetSearch();mode='list';scrollYBefore=0;cropMode=false}
  goHome();break}
 case 'examples':showExamples();break;
 case 'exampleUnit':showExamples(num);break;
 case 'onlyExamples':{
  const before=chosen.slice(),keep=chosen.filter(isExample);
  if(!keep.length)break;
  chosen.splice(0,chosen.length,...keep);refresh(false,true);
  toast('已保留 '+keep.length+' 道例题',()=>{
   const added=chosen.filter(q=>!before.includes(q));
   chosen.splice(0,chosen.length,...before.filter(q=>!isExample(q)||chosen.includes(q)),...added);
   refresh(false,true);
  });break}
 case 'help':help();break;
 case 'library':library();break;
 case 'close':modal.close();break;
 case 'closePanel':closePanel();break;
 case 'showToc':document.body.classList.add('show-toc');break;
 case 'showBasket':document.body.classList.add('show-basket');break;
 case 'fold':opened.has(num)?opened.delete(num):opened.add(num);drawToc();break;
 case 'collapse':opened=opened.size?new Set():new Set(units.map((_,i)=>i));drawToc();break;
 case 'unit':goUnit(num);break;
 case 'section':{const [a,j]=v.split('-').map(Number);goUnit(a,targets[a][j].s);break}
 case 'origin':if(screen==='home'&&mode==='examples'){teacherPages(id);break}
 if(screen!=='home'){modal.close();goHome()}goto(id.page,id.id);break;
 case 'goto':goto(num);break;
 case 'mode':
 if(v===mode)break;
 if(v==='book'){
 const n=pageQuery();const first=visible()[0];goto(n!==null&&n<=maxPage?n:first?.page??page,first?.id)
 }else{mode='list';cropMode=false;kind='';drawStage(true)}
 break;
 case 'prev':goto(page-1);break;
 case 'next':goto(page+1);break;
 case 'jumpPage':jumpDialog();break;
 case 'scale':case 'fit':zoom=name==='fit'?100:clamp(zoom+num,75,225);drawStage();break;
 case 'crop':cropMode=!cropMode;drawStage();break;
 case 'addCrop':cropMode=false;toggle(preview);break;
 case 'toggle':case 'remove':toggle(id);break;
 case 'zoomQ':enlarge(id);break;
 case 'picScale':{const img=$('.large-img img');img.style.width=clamp(img.offsetWidth*(num>0?1.25:.8),180,3200)+'px';break}
 case 'moveDown':case 'moveUp':move(v,chosen.indexOf(id)+(name==='moveDown'?1:-1));break;
 case 'random':openRandom();break;
 case 'selectAll':{
 const arr=visible(),all=arr.every(q=>selected(q.id)),before=[...chosen];
 if(all){for(const q of arr)chosen.splice(chosen.indexOf(q),1)}
 else chosen.push(...arr.filter(q=>!selected(q.id)));
 refresh(!all,true);
 if(all)toast('已取消选择当前范围',()=>{before.forEach((q,i)=>{if(!selected(q.id))chosen.splice(i,0,q)});refresh(false,true)});
 break}
 case 'clear':{
 const before=[...chosen],old=editing,options=prefs;chosen.length=0;editing=null;prefs={...base,spaces:{}};refresh(false,true);
 toast('已清空 '+before.length+' 道题',()=>{chosen.unshift(...before.filter(q=>!selected(q.id)));prefs=options;editing=old;refresh(false,true)});break}
 case 'undo':if(restoreFn){const fn=restoreFn;restoreFn=null;fn();$('#notice').classList.remove('on')}break;
 case 'mobileSearch':$('.topbar').classList.toggle('searching');if($('.topbar').classList.contains('searching'))search.focus();break;
 case 'resetSearch':resetSearch();drawToc();drawStage(true);break;
 case 'generate':if(chosen.length){scrollYBefore=window.scrollY;renderEditor()}break;
 case 'save':savePaper();break;
 case 'saveAs':savePaper(true);break;
 case 'deletePaper':ask('删除这份试卷？','删除后仍会保留当前试题篮。','删除',()=>{papers=papers.filter(p=>p.id!==v);if(editing===v)editing=null;persist();library()});break;
 case 'restore':restorePaper(v);break;
 case 'download':exportPdf();break;
 case 'print':printPaper();break;
 case 'qspace':{
 const [k,delta]=v.split(':'),current=Number(b.closest('.room').dataset.room);
 prefs.spaces[k]=clamp(Math.round((current+Number(delta))*10)/10,0,90);updatePaper();persist();break}
 }
});
function searchNow(){
 const value=search.value.trim();
 if(screen!=='home'){mode='list';view('home');drawBasket()}
 if(mode!=='examples')mode='list';
 query=value;kind='';cropMode=false;drawToc();drawStage(true)
}
search.addEventListener('input',e=>{if(!e.isComposing)searchNow()});
search.addEventListener('compositionend',searchNow);
search.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){searchNow();search.blur();$('.topbar').classList.remove('searching')}};
document.addEventListener('change',e=>{
 if(e.target.id==='kind'){kind=e.target.value;drawStage(true)}
 if(e.target.id==='exampleUnit')showExamples(Number(e.target.value));
});
document.addEventListener('keydown',e=>{
 if(modal.open)return;
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('.topbar').classList.add('searching');search.focus();search.select();return}
 if(e.key==='Escape'){
 closePanel();if(cropMode){cropMode=false;drawStage()}
 if(query||$('.topbar').classList.contains('searching')){resetSearch();drawToc();drawStage(true);search.blur()}
 }
 if(e.target.matches('input, textarea, select')||screen!=='home'||mode!=='book'||cropMode)return;
 if(e.key==='ArrowLeft')goto(page-1);else if(e.key==='ArrowRight')goto(page+1)
});
document.addEventListener('dragstart',e=>{
 const el=e.target.closest('[data-row]');
 if(!el)return;
 drag=el.dataset.row;e.dataTransfer.setData('text/plain',drag);e.dataTransfer.effectAllowed='move';el.classList.add('dragging')
});
document.addEventListener('dragover',e=>{
 const el=e.target.closest('[data-row]');
 if(!el||!drag)return;
 e.preventDefault();$$('.drop').forEach(el=>el.classList.remove('drop'));el.classList.add('drop');
});
document.addEventListener('drop',e=>{
 const el=e.target.closest('[data-row]');if(!drag||!el)return;
 e.preventDefault();move(drag,chosen.indexOf(item(el.dataset.row)));drag=null
});
document.addEventListener('dragend',()=>{drag=null;$$('.dragging,.drop').forEach(el=>el.classList.remove('dragging','drop'))});
modal.addEventListener('click',e=>{if(e.target===modal&&!modal.classList.contains('busy')){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
modal.addEventListener('cancel',e=>{if(modal.classList.contains('busy'))e.preventDefault()});
window.addEventListener('hashchange',()=>{
 if(window.edition.isExamples())showExamples();
 else if(mode==='examples')$('#selectNav').click();
});
if(!navigator.platform.includes('Mac'))$('#shortcut').textContent='Ctrl K';
drawToc();drawStage();drawBasket();

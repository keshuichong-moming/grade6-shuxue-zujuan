'use strict';
// 由制作工具/书架/书目.json 生成。
const bookshelf=[{"id":"pep6","entry":"index.html","dir":"","name":"六年级上册","short":"六上","code":"拾题6上","pages":126,"first":3,"jump":119,"last":118,"special":{"119":"后记","120":"空白页","121":"封底"},"count":286,"examples":29,"search":["37页4题","37页6题","练习七第6题","圆的面积"],"preload":["q3_1","q42_3","q37_6"],"guides":"为方格作图、数对题和较长的解答区添加浅色辅助线","samples":[["example10","六年级上册数学综合练习","含数对、计算、图形和应用题","q4_1 q19_1 q23_2 q37_3 q42_3 q57_1 q66_5 q83_2 q85_1 q92_3"],["example20","六年级上册数学单元复习","分数乘除法、圆、百分数","q19_5 q19_7 q23_5 q24_2 q29_2 q37_2 q37_6 q42_1 q42_4 q42_6 q52_2 q58_4 q58_5 q66_3 q67_4 q83_5 q87_2 q92_1 q94_3 q94_8"],["mixed10","六年级数学综合练习","例题、分数计算与作图，需备圆规","q42_2 q19_4 q24_3 e27_6 q4_1 q50_1 e90_4 q83_7 q83_1 q91_1"],["mixed3","数学随堂练习","长资料与短题混排，附空白统计表","q37_3 q114_3 q82_1"]]},{"id":"pep3","entry":"grade3.html","dir":"g3/","name":"三年级上册","short":"三上","code":"拾题3上","pages":114,"first":4,"jump":107,"last":102,"special":{"103":"自我评价","104":"后记","105":"附页 1","106":"空白页","107":"附页 2","108":"空白页","109":"封底"},"count":313,"examples":36,"search":["23页3题","23页3题","练习九第4题","混合运算"],"preload":["g3q4_2","g3q5_1","g3q7_1","g3q10_2","g3q8_2","g3q9_5","g3q10_3"],"guides":"列竖式时显示对位方格，长解答区显示浅色横线","samples":[["example10","三年级上册数学综合练习","看图、计算、长度单位和解决问题","g3q4_2 g3q7_2 g3e12_1 g3q22_2 g3q27_3 g3q43_1 g3q46_5 g3q62_2 g3q75_2 g3q88_4"],["example20","三年级上册数学期末复习","来自七个单元，含例题和多步应用题","g3q99_1 g3q9_2 g3q10_2 g3q15_3 g3e14_1 g3q21_1 g3q23_3 g3q27_3 g3q30_1 g3q42_1 g3q44_1 g3q46_5 g3q53_2 g3q62_2 g3q69_1 g3q75_2 g3q81_1 g3q91_1 g3q88_4 g3q99_4"],["mixed10","三年级数学例题再练","10 道学生版例题，练习读图、列式与解答","g3e1_1 g3e6_1 g3e8_1 g3e22_1 g3e40_1 g3e50_1 g3e62_1 g3e76_1 g3e81_1 g3e87_1"],["ruler","长度测量与画线段","准备直尺和圆规，按实际大小打印","g3q21_2 g3q23_1 g3q23_5 g3q65_2 g3q64_2"]]}];
const currentBook=bookshelf.find(b=>b.id===document.documentElement.dataset.book)||bookshelf[0];

;
'use strict';
const paths={
target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 8-8m-3-1h4v4',
bookmark:'M6 3h12v18l-6-4-6 4z',
flag:'M5 21V4c5-5 9 5 15 0v10c-6 5-10-5-15 0',
wrong:'M20.5 11a8.5 8.5 0 1 1-4-6.9M9 11l3 3 7.5-9.5M17.5 17.5 22 22',
again:'M3 11A9 9 0 1 1 5 18M3 5v6h6m3-4v5l3.5 2',
swap:'M3 7h17l-4-4m5 14H4l4 4M20 7l-4 4M4 17l4-4',
copy:'M9 9h12v12H9zM5 15H3V3h12v2',
dots:'M5 12h.15M12 12h.15M19 12h.15',
refresh:'M4 10a8 8 0 0 1 13.7-4.3L21 9m0-6v6h-6m5 5a8 8 0 0 1-13.7 4.3L3 15m0 6v-6h6',
jumpPage:'M4 3h16v18H4zM8 8h8m-8 4h4m-4 4h8',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
spark:'M11 3c0 5-3 8-8 8 5 0 8 3 8 9 0-6 3-9 9-9-6 0-9-3-9-8ZM19 2v5m-2.5-2.5h5',
dual:'M3 4h8v16H3zM14 4h7v16h-7zM6 8h2m9 0h1M6 12h2m9 0h1',
pin:'M9 2h6v2l1 6 3 2v2H5v-2l3-2 1-6zM12 14v8',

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
// 两个存储后缀沿用首版，与已发的六上选题码、老网址和试卷兼容。
const draftStore=b=>'shiti-'+b.id+'-2026-1';
const teacherStore=b=>'shiti-'+b.id+'-teacher-v2';
const bookCover=window.BOOK.cover||currentBook.dir+'book/cover.webp';
const shelfCovers=new Map();
const passedCode='shiti-incoming-';
const readingPlace='shiti-reader-';
function storedValue(storage,key){
 try{return JSON.parse(window[storage].getItem(key))||{}}catch{return {}}
}
function bookSnapshot(b){
 const bag=storedValue('localStorage',draftStore(b));
 const t=storedValue('localStorage',teacherStore(b));
 const amounts=[];
 if(bag.selected?.length)amounts.push('已选 '+bag.selected.length+' 题');
 if(bag.papers?.length)amounts.push('存卷 '+bag.papers.length+' 份');
 if(t.lastPage>0&&t.lastPage<=b.jump)amounts.push('上次 P'+Number(t.lastPage));
 return amounts.join(' · ')
}
function openShelf(){
 const list=[...bookshelf].sort((a,b)=>a.code.localeCompare(b.code,'zh-CN',{numeric:true}));
 popup('切换年级',`<div class="shelf-list">${list.map(b=>{
  const on=b.id===currentBook.id;
  return `<button class="shelf-row" data-to-book="${b.id}" aria-current="${on?'true':'false'}">
   <span class="shelf-img">${icon('book',25)}<img alt="" data-cover="${b.id}"></span>
   <span class="shelf-label"><strong>${b.name}<small>人教版数学</small></strong><span>共 ${b.count} 道题 · 含 ${b.examples} 道例题</span>
   <span class="shelf-state">${esc(bookSnapshot(b))||'从教材选题'}</span></span>
   <span class="shelf-go">${on?icon('check',17)+' 当前':icon('right',20)}</span>
  </button>`
 }).join('')}</div><p class="shelf-note">每册单独保存试题篮、错题本和试卷。切换后，随时可以回来继续。</p>`,'shelf-modal');
 for(const b of list){
  const img=modal.querySelector('[data-cover="'+b.id+'"]');
  img.onload=()=>img.classList.add('ready');
  if(b===currentBook)img.src=bookCover;
  else if(!window.edition)img.src=b.dir+'book/cover.webp';
  else{
   if(!shelfCovers.has(b.id))shelfCovers.set(b.id,window.edition.picture('cover',b.dir));
   shelfCovers.get(b.id).then(src=>{if(img.isConnected)img.src=src}).catch(()=>shelfCovers.delete(b.id))
  }
  img.closest('button').onclick=()=>{
   if(b.id===currentBook.id){modal.close();return}
   const route=screen==='review'?'review':screen==='library'?'library':screen!=='home'?'':mode==='book'?'book':mode==='examples'?'examples':'';
   switchBook(b,route)
  }
 }
}
function switchBook(b,route=''){
 if(preparingPaper){toast('请等试卷生成完再切换');return}
 if(!persist()&&(chosen.length||papers.length)){
  $('#modal .modal-content').insertAdjacentHTML('afterbegin','<p class="confirm">浏览器存储不足。请先下载本卷，避免丢失当前选题。</p>');return
 }
 savePlace();
 try{
  if(screen==='home')sessionStorage.setItem(readingPlace+currentBook.id,JSON.stringify({mode,u,section,exampleUnit,query,kind,scroll:scrollY}));
  if(!route||route==='examples')sessionStorage.setItem('shiti-switch-to',b.id)
 }catch{}
 const url=new URL(b.entry,location.href);
 if(window.edition){
  url.hash=new URL(window.edition.target(route),location.href).hash;
 }else if(route)url.hash=route;
 location.assign(url.href)
}
function restoreReading(){
 try{
  if(sessionStorage.getItem('shiti-switch-to')!==currentBook.id)return;
  sessionStorage.removeItem('shiti-switch-to');
  const r=storedValue('sessionStorage',readingPlace+currentBook.id);
  if(r.mode!==mode||!['examples','list'].includes(mode)||!units[r.u])return;
  if(r.section&&!targets[r.u].some(t=>t.s===r.section))return;
  u=r.u;section=r.section;opened=new Set([u]);
  if(exampleGroups.some(g=>g.i===r.exampleUnit))exampleUnit=r.exampleUnit;
  query=typeof r.query==='string'?r.query:'';search.value=query;kind=typeof r.kind==='string'?r.kind:'';
  if(r.scroll>0)requestAnimationFrame(()=>window.scrollTo(0,r.scroll));
 }catch{}
}
function otherBookCode(raw){
 const s=raw.normalize('NFKC').replace(/\s/g,'');
 const target=bookshelf.find(b=>b.id!==currentBook.id&&s.startsWith(b.code));
 if(!target||s.length>18000||!/^[a-z0-9.-]+$/i.test(s.slice(target.code.length)))return;
 const hint=$('#incomingHint');
 hint.innerHTML=`这是${target.name}的选题码。<button id="changeForCode" class="text-btn">切到${target.short}接收 ${icon('arrow',14)}</button>`;
 $('#changeForCode').onclick=()=>{
  try{sessionStorage.setItem(passedCode+target.id,s)}catch{}
  switchBook(target,'receive')
 }
}
function takeCode(){
 try{
  const name=passedCode+currentBook.id,raw=sessionStorage.getItem(name);
  sessionStorage.removeItem(name);return raw||''
 }catch{return ''}
}

// 浏览器后退可能还原几分钟前的整页内存，若期间在同册又做过题，先重新读取新版草稿。
let leavingShelf=null;
function savedEdition(){
 try{return JSON.stringify([localStorage.getItem(draftStore(currentBook)),localStorage.getItem(teacherStore(currentBook))])}catch{return null}
}
window.addEventListener('pagehide',event=>{
 if(event.persisted)leavingShelf=savedEdition()
});
window.addEventListener('pageshow',event=>{
 if(!event.persisted)return;
 if(modal.open&&modal.classList.contains('shelf-modal'))modal.close();
 if(leavingShelf&&leavingShelf!==savedEdition())location.reload();
 leavingShelf=null
});

;
'use strict';
// 便于按纸书题号核对，排版始终沿用原顺序。两栏只配相邻、已有安全折行坐标的题。
const filledOnPage=new Set(('e1_1 e2_2 q2_1 q2_2 q3_2 q3_3 q4_1 q6_2 e7_4 q7_1 q8_1 q11_1 q11_2 q12_1 q12_2 q13_1 q19_1 q36_3 e45_2 e46_4 q52_4 q53_4 q84_4 e104_3 q111_1 q111_2 q113_1 q114_2').split(' '));
// 这些题既要在图上标记，还要另写数对、结论或建议。
const alsoWrite=new Set('e2_2 q3_2 q11_1 q114_2 e104_3 q111_2'.split(' '));
const longAnswers=new Set(('q26_2 q38_3 q50_2 q66_2 q73_3 e89_3 e2_2 q3_2 q11_1 q114_2 e104_3 q111_2 q13_3 q38_2 e62_1 q69_2 q14_2 q20_3 q20_4 q28_2 q29_1 q29_4 q37_5 q38_1 q40_6 q43_1 q43_3 q57_2 q58_5 q58_6 q59_5 q67_4 q67_5 q68_1 q69_3 e76_2 e79_1 e81_2 q83_6 q84_1 q84_2 q85_1 q87_1 q87_2 q87_4 q87_5 q88_1 q88_2 q92_5 q92_7 q94_7 q94_8 q99_1 q99_2 q99_3 q100_3 q110_3 q112_4 q112_5 q113_3 q113_4 q114_1 e116_1 e97_1').split(' '));
// 每册可按本册题型补充规则，全部以稳定题号对应。毫米实测的题图锁定纸书尺寸。
const paperRules=window.BOOK.flow?.rules||{};
for(const [id,r] of Object.entries(paperRules)){
 if(r.inline)filledOnPage.add(id);
 if(r.also)alsoWrite.add(id);
 if(r.long)longAnswers.add(id)
}
const fullScale=q=>q.trueSize?25.4/72:Math.min(.404,(170-(paperRules[q.id]?.reserve||0))/q.w);
function paperTop(first,o){
 if(!first)return 17;
 if(!o.compactHead)return o.withName?41:31;
 return o.withName&&Array.from(o.title?.trim()||commonTitle).length>16?29:21
}
const paperBottom=276;
const sourceSpace=o=>o.withSource?5:0;
const largeSpace={q22_1:111,q37_3:111,q36_2:134,q4_3:105,q9_1:115,q15_2:136,q42_2:127,q111_2:92};
const answerLimit=q=>largeSpace[q?.id]||90;
function writingRoom(q,o){
 const fixed=o.spaces?.[q.id],draw=q.drawingMm||0;
 const inline=!alsoWrite.has(q.id)&&(filledOnPage.has(q.id)||q.type==='选择题'||q.type==='填空题'&&q.id!=='q117_1');
 const large=longAnswers.has(q.id),work=writing[q.id]?.[1]||0;
 const wide=o.gap===30,economy=o.gap===5;
 let floor,normal,roomy;
 if(Number.isFinite(fixed)){
  const v=Math.min(answerLimit(q),Math.max(0,fixed));
  return {floor:v,normal:v,roomy:v,fixed:true,inline,draw}
 }
 if(draw){
  floor=draw;normal=draw+(wide?10:3);roomy=Math.min(answerLimit(q),draw+20)
 }else if(inline){
  floor=wide?9:economy?2:3;
  normal=wide?16:economy?4:8;
  roomy=wide?32:22;
 }else{
  const multi=work||large;
  floor=economy?Math.max(4.2,work*.43,large?7:0):Math.max(large?15:10,work)+(wide?10:0);
  normal=economy?Math.max(8,work*.66,large?12:0):Math.max(large?30:21,work+(work?8:0))+(wide?11:0);
  roomy=Math.max(normal+10,wide?56:42,work+32,multi?61:0);
  if(q.id==='q114_3'){
   floor=economy?26:wide?44:36;normal=wide?65:54;roomy=82
  }
 }
 if(o.fit&&!draw){
  if(inline)floor=wide?8:economy?2:3;
  else if(q.id==='q114_3')floor=wide?36:economy?24:28;
  else floor=wide?Math.max(17,work+4,large?20:0):economy?Math.max(3,work*.4,large?6:0):Math.max(9,work*.88,large?13:0)
 }
 if(o.balance&&!draw){
  floor=inline?3:Math.max(9,work*.88,large?13:0,q.id==='q114_3'?28:0)
 }
 if(q.id==='q111_2'){
  // 白棋有十二手。留足四列三排的数对空位。
  floor=Math.max(floor,31+sourceSpace(o));
  normal=Math.max(normal,floor+5)
 }
 const minimum=paperRules[q.id]?.minMm;
 if(minimum){
  floor=Math.max(floor,minimum+sourceSpace(o));
  normal=Math.max(normal,floor+3);
  roomy=Math.max(roomy,normal+6)
 }
 if(largeSpace[q.id])roomy=Math.max(roomy,largeSpace[q.id]);
 return {floor,normal,roomy:Math.min(roomy,answerLimit(q)),inline,draw}
}
function printCell(q,index,o,half=false){
 const flow=window.BOOK.flow||{},spec=half?flow.half?.[q.id]:flow.tight?.[q.id];
 if(half&&(!spec||q.trueSize||q.crop||o.spaces?.[q.id]!=null))return null;
 const width=spec?spec.w/4:q.w,height=spec?spec.h/4:q.h;
 const side=!!o.side&&q.id==='q114_3'&&spec&&!half&&o.guides!==false&&o.spaces?.[q.id]==null;
 const scale=half?Math.min(.37,78/width):spec?Math.min(.404,(side?133:170)/width):fullScale(q);
 const w=width*scale,h=height*scale;
 const anchor=spec?spec.a*scale/4:(q.anchor?q.anchor*scale:Math.min(3.1,h/2));
 const room=writingRoom(q,o),src=sourceSpace(o);
 if(side){room.floor=12+(o.withSource?3:0);room.normal=26;room.roomy=40}
 if(half&&!room.inline&&!room.draw&&!room.fixed){
  // 半栏的书写宽度也减半。混合运算和应用题留出至少两行书写空间。
  const floor=o.gap===5?8.5:o.gap===30&&!o.balance?22:16;
  room.floor=Math.max(room.floor,floor);room.normal=Math.max(room.normal,floor+6)
 }
 const mode=paperModes.find(m=>m.gap===o.gap)||paperModes[1];
 let zoom=mode.zoom;
 if(half)zoom=Math.max(.945,zoom);
 else if(o.fit)zoom=(h>145?.80:h>70?.821:.85)+(o.gap===30&&!o.balance?.041:0);
 else if(h>145)zoom=Math.max(.80,mode.zoom-.09);
 else if(h>78)zoom=Math.max(.84,mode.zoom-.045);
 // 对有比例尺的图同时保留图和标尺。小号价签及测量图避免过度缩小。
 if(side)zoom=.969;
 if(paperRules[q.id]?.fine)zoom=Math.max(zoom,.935);
 if(q.trueSize)zoom=1;
 if(q.id==='q87_1'||q.id==='e102_1')zoom=Math.max(zoom,.9);
 if(filledOnPage.has(q.id)&&q.type==='操作题'&&!['e46_4','q111_1'].includes(q.id))zoom=Math.max(zoom,.9);
 const blockH=Math.max(6,h),lowH=Math.max(6,h*zoom);
 const floor=Math.max(src,room.floor),normal=Math.max(src,room.normal),roomy=Math.max(src,room.roomy);
 const shape=spec?(half?'half':'tight'):'';
 return {q,index,w,h,zoom,anchor,room,shape,side,min:lowH+floor,mid:blockH+floor,ideal:blockH+normal,max:blockH+roomy}
}
function pairRow(a,b){
 if(!a||!b)return null;
 const aa=Math.max(a.anchor,b.anchor),d1=aa-a.anchor,d2=aa-b.anchor;
 const d=Math.abs(a.h+d1-b.h-d2);
 if(d>14.5)return null;
 const height=key=>Math.max(a[key]+d1,b[key]+d2);
 return {a,b,d1,d2,min:height('min'),mid:height('mid'),ideal:height('ideal'),max:height('max'),penalty:.21+.39*(d/10)**2}
}
function rowGroup(cells,choices){
 return cells.map((a,i)=>{
  const b=pairRow(choices[i],choices[i+1]);
  return {single:{a,min:a.min,mid:a.mid,ideal:a.ideal,max:a.max,penalty:0},pair:b}
 })
}
// 每一种行组合都有四个尺度。先缩间隔和答题区，再在可读下限内等比缩小图像。
function blendHeight(min,mid,ideal,max,grade){
 if(grade<=1)return min+(mid-min)*grade;
 if(grade<=2)return mid+(ideal-mid)*(grade-1);
 return ideal+(max-ideal)*(grade-2)
}
function gradeFor(row,available){
 const {min,mid,ideal,max}=row;
 if(available>=max)return 3;
 if(available>=ideal)return 2+(available-ideal)/(max-ideal||1);
 if(available>=mid)return 1+(available-mid)/(ideal-mid||1);
 return Math.max(0,(available-min)/(mid-min||1))
}
function extendRow(chain,row,sep,pair){
 const exists=!!chain;
 return {row,prev:chain,min:(chain?.min||0)+row.min+(exists?sep:0),mid:(chain?.mid||0)+row.mid+(exists?sep:0),
  ideal:(chain?.ideal||0)+row.ideal+(exists?6.2:0),max:(chain?.max||0)+row.max+(exists?10:0),
  penalty:(chain?.penalty||0)+row.penalty,pairs:(chain?.pairs||0)+(pair?1:0)}
}
function solvePages(groups,o,sep){
 const total=groups.length,best=Array(total+1);
 best[total]={cost:0,pages:0};
 // 从后向前同时决定断页和同一页的行组合。每个并排数量保留最紧凑的可行路径。
 for(let i=total-1;i>=0;i--){
  const cap=paperBottom-paperTop(!i,o);
  let prev=[null],twoBack=[];
  for(let j=i;j<total;j++){
   const next=[],single=groups[j].single,pair=j>i&&groups[j-1].pair;
   for(let k=0;k<prev.length;k++){
    const pre=prev[k];
    if(pre===undefined)continue;
    if(j>i&&pre.min+single.min+sep>cap+.00001)continue;
    next[k]=extendRow(pre,single,sep,false)
   }
   if(pair)for(let k=0;k<twoBack.length;k++){
    const pre=twoBack[k];
    if(pre===undefined||(pre?.min||0)+pair.min+(pre?sep:0)>cap+.00001)continue;
    const v=extendRow(pre,pair,sep,true),other=next[k+1];
    if(!other||v.min+v.penalty*1.6<other.min+other.penalty*1.6)next[k+1]=v
   }
   twoBack=prev;prev=next;
   if(!prev.length&&!twoBack.length)break;
   const tail=best[j+1],pages=1+tail.pages;
   if(best[i]&&pages>best[i].pages)continue;
   for(const used of next){
    if(!used)continue;
    const grade=gradeFor(used,cap);
    const sparse=Math.max(0,1-used.ideal/cap),empty=Math.max(0,1-used.max/cap);
    const shrink=Math.max(0,1-grade),squeeze=Math.max(0,2-grade);
    const solo=i===j&&total>1?Math.max(0,.9-used.ideal/cap)*14:0;
    const cost=tail.cost+solo+26*sparse*sparse+85*empty*empty+used.penalty+1.5*squeeze**2+6*shrink**2;
    if(!best[i]||pages<best[i].pages||cost<best[i].cost){
     best[i]={pages,cost,end:j+1,grade,used}
    }
   }
  }
 }
 return best
}
function resolveCell(cell,grade,o,x,y,offset,half,capacity,rowId){
 const {q,index,room}=cell,src=sourceSpace(o);
 let zoom=grade<1?cell.zoom+(1-cell.zoom)*grade:1;
 const gap=room.fixed?room.normal:blendHeight(room.floor,room.floor,room.normal,room.roomy,grade);
 // 对老师手工框选的超长内容也只同比例缩放，不裁切题面。
 if(cell.h*zoom+Math.max(gap,src)>capacity+.0001)
  zoom=Math.min(zoom,(capacity-Math.max(gap,src))/cell.h);
 const w=cell.w*zoom,h=cell.h*zoom;
 const anchor=Math.max(2.1,Math.min(Math.max(h-1.7,3.5),cell.anchor*zoom));
 return {id:q.id,q,n:index+1,x,y:y+offset,w,h,gap,anchor,head:paperTop(true,o),side:!!cell.side,art:cell.shape,half,row:rowId,inline:room.inline,manual:!!room.fixed}
}
function arrangeSheet(questions,o){
 if(!questions.length)return [];
 const mode=paperModes.find(m=>m.gap===o.gap)||paperModes[1],sep=o.balance?3:o.fit?Math.max(2.8,mode.sep-1):mode.sep;
 const cells=questions.map((q,i)=>printCell(q,i,o));
 const half=o.columns===false?[]:questions.map((q,i)=>printCell(q,i,o,true));
 const best=solvePages(rowGroup(cells,half),o,sep);
 const pages=[];
 for(let i=0;i<cells.length;){
  const choice=best[i],{grade,used,end}=choice,rows=[],page=[];
  for(let step=used;step;step=step.prev)rows.push(step.row);
  rows.reverse();
  const space=blendHeight(sep,sep,6.2,10,grade);
  let y=paperTop(!i,o);
  const height=paperBottom-y;
  rows.forEach((row,k)=>{
   const box=blendHeight(row.min,row.mid,row.ideal,row.max,grade);
   if(row.b){
    const first=resolveCell(row.a,grade,o,23,y,row.d1,true,height,k);
    const second=resolveCell(row.b,grade,o,116,y,row.d2,true,height,k);
    for(const cell of [first,second]){
     const free=y+box-cell.y-cell.h;
     cell.gap=Math.max(cell.gap,Math.min(answerLimit(cell.q),free))
    }
    page.push(first,second)
   }else page.push(resolveCell(row.a,grade,o,24,y,0,false,height,k));
   y+=box+space
  });
  pages.push(page);i=end
 }
 return pages
}
// 同一套题以不同的版心和留白下限试排，优先取同序页数少、各页饱满的方案。
function shortestSpan(pages,o){
 let low=1;
 for(const [i,p] of pages.entries()){
  const top=paperTop(!i,o);
  const end=Math.max(...p.map(it=>it.y+Math.max(it.h,6)+Math.max(it.gap,sourceSpace(o))));
  low=Math.min(low,(end-top)/(paperBottom-top))
 }
 return low
}
function choosePageBreaks(questions,o){
 const pages=arrangeSheet(questions,o);
 if(pages.length<=1)return pages;
 const ratio=shortestSpan(pages,o);
 let best=pages,score=ratio;
 const trials=[{compactHead:true}];
 if(ratio<=.79||o.gap!==30)trials.push({fit:true},{fit:true,compactHead:true});
 if(o.gap===30&&ratio<.61)trials.push({fit:true,compactHead:true,balance:true});
 for(const config of trials){
  const args={...o,...config},other=arrangeSheet(questions,args);
  if(other.length>best.length)continue;
  const low=shortestSpan(other,args);
  if(other.length<best.length||low>score+.045){
   best=other;score=low
  }
  if(best.length===1)break
 }
 // 统计资料夹在两题之间时，利用图表右侧按年份作答。仅在确实省页或避免落单时采用。
 if(best.length>1&&(o.gap!==30||score<.7)&&o.guides!==false&&questions.some(q=>q.id==='q114_3')){
  const args={...o,fit:true,compactHead:true,balance:o.gap===30,side:true};
  const other=arrangeSheet(questions,args);
  if(other.length<best.length||(other.length===best.length&&score<.7&&shortestSpan(other,args)>score+.1))best=other
 }
 return best
}
// 页数、顺序及老师手调的区域不变。较空的纸面优先放大完整图形，并补足多步题的解答空间。
function paginate(questions,o){
 const pages=choosePageBreaks(questions,o);
 const forms=window.BOOK.flow?.detail;
 for(const p of pages){
  const end=Math.max(...p.map(it=>it.y+Math.max(6,it.h)+Math.max(sourceSpace(o),it.gap)));
  let spare=paperBottom-end;
  if(spare<12)continue;
  for(const it of p){
   if(it.half||it.manual||it.q.crop)continue;
   const form=forms?.[it.id];
   if(!form)continue;
   const scale=Math.min(.404/4,170/form.w);
   const finalGap=it.q.type==='计算题'?Math.min(it.gap,39):it.gap;
   const delta=form.h*scale-it.h+finalGap-it.gap;
   if(form.h*scale<=it.h||spare<delta)continue;
   it.art='detail';it.w=form.w*scale;it.h=form.h*scale;it.anchor=form.a*scale;it.gap=finalGap;
   for(const later of p)if(later.row>it.row)later.y+=delta;
   spare-=delta
  }
  if(spare<16)continue;
  const work=p.filter(it=>it.art!=='detail'&&!it.half&&!it.manual&&!it.inline&&!it.q.crop&&!it.q.drawingMm);
  for(const it of work){
   const extra=Math.min(spare,Math.max(0,(longAnswers.has(it.id)?83:writing[it.id]?76:56)-it.gap));
   if(extra<=0)continue;
   it.gap+=extra;
   for(const later of p)if(later.row>it.row)later.y+=extra;
   spare-=extra
  }
 }
 return pages
}

// 仅在有一页连答题区都只占约一半时考虑移动一道题。普通卷、手调卷和框选题保留次序。
function pageUsage(page,index,p){
 const top=index?17:(page[0]?.head||paperTop(true,p));
 const end=Math.max(...page.map(v=>v.y+Math.max(6,v.h)+Math.max(v.gap,sourceSpace(p))));
 return (end-top)/(paperBottom-top)
}
function balanceProposal(list,p,pages){
 if(list.length<3||p.copies>1||p.orderPin||list.some(q=>q.crop||Number.isFinite(p.spaces?.[q.id])))return null;
 pages=pages||paginate(list,p);
 if(pages.length<2)return null;
 const spans=pages.map((v,i)=>pageUsage(v,i,p)),low=Math.min(...spans);
 if(low>.55)return null;
 const weakest=spans.indexOf(low),small=pages[weakest];
 const start=small[0].n-1,end=small.at(-1).n-1,n=list.length;
 let best=null;
 // 只在落单题和相邻分页点附近尝试，长试卷也不会全排列。
 const visited=new Set();
 function attempt(from,to){
  if(from<0||to<0||from>=n||to>=n||from===to)return;
  if(from===to+1)[from,to]=[to,from];
  const key=from*n+to;
  if(visited.has(key))return;
  visited.add(key);
  const next=list.slice();
  next.splice(to,0,next.splice(from,1)[0]);
  const test=paginate(next,p);
  if(test.length>(best?.pages.length||pages.length))return;
  const fill=test.length===1?1:Math.min(...test.map((v,i)=>pageUsage(v,i,p)));
  if(test.length===pages.length&&(fill<.555||fill<low+.065))return;
  if(test.length>1&&fill<=low)return;
  const score=fill-.024*Math.abs(from-to);
  if(!best||test.length<best.pages.length||score>best.score+.0001)
    best={list:next,pages:test,score,from,to,saved:pages.length-test.length}
 }
 const candidates=[start-1,start,end-1,end,start+1,end+1];
 for(const i of candidates)attempt(i,i+1);
 if(n<=7){
  for(let gap=2;gap<n;gap++)for(let i=0;i<n-gap;i++){
   attempt(i,i+gap);attempt(i+gap,i)
  }
 }else if(!best||best.score<.68){
  for(const boundary of [start,end]){
   for(const d of [2,-2,3,-3]){attempt(boundary,boundary+d);attempt(boundary+d,boundary)}
  }
 }
 return best
}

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
// 一条教材题号有时包含一整组算式或多问应用题。最低留白按实际书写量单独设定。
const writing={
 ...Object.fromEntries(Object.entries(paperRules).filter(([,r])=>r.work).map(([id,r])=>[id,r.work])),
 q18_2:[4,17],q19_2:[2,18],q19_5:[2,12],q21_1:[4,17],e22_4:[2,12],q22_1:[3,23],
 q23_1:[6,21],q23_3:[6,32],q23_5:[6,32],q23_6:[6,32],q24_1:[2,16],
 q30_1:[6,24],q31_1:[6,32],q36_2:[4,16],q37_2:[8,23],q37_3:[3,19],q42_2:[12,36],
 q43_1:[3,26],q57_1:[3,15],q59_3:[1,21],q63_1:[3,19],q66_2:[2,17],q68_5:[2,19],
 q110_1:[5,34],q110_2:[4,29],q111_3:[6,21],q112_1:[6,32]
};
function workHint(list){
 const groups=list.filter(q=>(writing[q.id]?.[0]||0)>=3);
 if(!groups.length)return '';
 const sum=groups.reduce((a,q)=>a+writing[q.id][0],0);
 return groups.length===1?'其中第 '+(list.indexOf(groups[0])+1)+' 题含 '+sum+' 小题':'其中 '+groups.length+' 道成组题共 '+sum+' 小题'
}
// 只在原尺寸放得下时提供一纸多份。不会把整页截图按比例缩到半页。
function stripInfo(pages,p,copies){
 if(![2,3].includes(copies)||pages.length!==1||!pages[0].length)return null;
 const size=297/copies,title=p.title.trim()||commonTitle;
 const twoRows=p.withName&&Array.from(title).length>19,top=twoRows?31:23;
 const rows=pages[0].map(it=>{
  const {q}=it,fixed=p.spaces?.[q.id],ink=writing[q.id]?.[1]||0,scale=fullScale(q);
  const gap=fixed??Math.max(p.gap===5?5:p.gap,q.drawingMm||0,p.gap===5?0:ink,writingRoom(q,p).floor);
  return {...it,x:24,half:false,side:false,art:'',anchor:(q.anchor?q.anchor*scale:2.8),w:q.w*scale,h:q.h*scale,gap,elastic:fixed==null&&!q.drawingMm}
 });
 const height=rows.reduce((h,r,i)=>h+Math.max(6,r.h)+Math.max(r.gap,p.withSource?5:0)+(i?5:0),0);
 const spare=size-top-11-height;
 if(spare<0){
  if(p.columns===false||rows.length<2)return null;
  return pairedSlips(rows,p,{twoRows,size,top,copies})
 }
 const flexible=rows.filter(r=>r.elastic).length;
 let y=top;
 for(const r of rows){
  r.y=y;
  if(flexible&&r.elastic)r.gap+=Math.min(18,spare/flexible);
  y+=Math.max(6,r.h)+Math.max(r.gap,p.withSource?5:0)+5
 }
 return {rows,twoRows,size,top,copies}
}
// 同一份小练习，单栏放不下时试用与整页一致的短题分栏，不缩小整张卷子。
function pairedSlips(rows,p,info){
 const half=rows.map((r,i)=>printCell(r.q,i,p,true));
 const best=Array(rows.length+1);
 best[rows.length]={height:0};
 for(let i=rows.length-1;i>=0;i--){
  const cur=rows[i],solo=Math.max(cur.h,6)+Math.max(cur.gap,sourceSpace(p));
  best[i]={height:solo+5+best[i+1].height,group:[{...cur,dy:0}],h:solo};
  const pair=pairRow(half[i],half[i+1]);
  if(!pair)continue;
  const together=[pair.a,pair.b].map((cell,j)=>{
   const {w,h,anchor}=cell;
   return {...rows[i+j],w,h,anchor,x:j?116:23,art:'half',half:true,dy:j?pair.d2:pair.d1,
    gap:Math.max(rows[i+j].gap,cell.room.floor,sourceSpace(p))}
  });
  const h=Math.max(...together.map(it=>it.dy+Math.max(it.h,6)+it.gap));
  const height=h+5+best[i+2].height;
  if(height<best[i].height)best[i]={group:together,h,height}
 }
 const spare=info.size-info.top-11-(best[0].height-5);
 if(spare<0)return null;
 const layout=[];
 for(let i=0;i<rows.length;i+=best[i].group.length)layout.push(best[i]);
 const count=layout.filter(line=>line.group.every(r=>r.elastic)).length;
 const result=[];let y=info.top;
 for(const {group,h} of layout){
  const box=h+(count&&group.every(it=>it.elastic)?Math.min(18,spare/count):0);
  for(const it of group){
   it.y=y+it.dy;
   if(it.elastic)it.gap=Math.min(answerLimit(it.q),box-it.dy-it.h);
   result.push(it)
  }
  y+=box+5
 }
 return {...info,rows:result}
}
// 多排算式在每一排下方分配答题区，题目总高度保持不变。
function printPlacement(it,p){
 const cuts=window.BOOK.flow?.rows?.[it.q.id],spare=it.gap-3-sourceSpace(p);
 if(!cuts?.length||it.art||spare<2)return it;
 const mmPerPx=it.w/(it.q.w*4);
 const pixels=Math.floor(spare/((cuts.length+1)*mmPerPx));
 if(pixels<2)return it;
 const extra=pixels*cuts.length*mmPerPx;
 return {...it,h:it.h+extra,gap:it.gap-extra,art:'r'+pixels}
}
// 只在有实际测量的页面给出标线，便于老师发现打印驱动的“适合纸张”缩放。
function rulerMark(line,text,x,y){
 const grey='#74767e';
 text('核对 5 厘米',x-3.4,y,2.8,400,'right',grey);
 line(x,y-.09,50,.18,grey);
 for(const dx of [0,50])line(x+dx-.1,y-1.35,.2,2.7,grey)
}
function stripOps(info,p){
 const {rows,twoRows,size,top,copies}=info,title=p.title.trim()||commonTitle;
 const ops=[];
 function line(x,y,w,h=.18,color='#9096a3'){ops.push({kind:'line',x,y,w,h,color})}
 function text(t,x,y,size,weight=400,align='left',color='#21222e',family='sans'){ops.push({kind:'text',t,x,y,size,weight,align,color,family})}
 for(let i=0;i<copies;i++){
  const baseY=i*size;
  if(i)for(let j=12;j<197;j+=4)line(j,baseY,2.5,.21,'#a3a6ae');
  text(title,14,baseY+13.4,Math.min(5.45,(!p.withName||twoRows?177:75)/Array.from(title).length),700);
  if(p.withName){
   ['班级','姓名','日期','得分'].forEach((t,k)=>{
    const x=twoRows?15+k*45:91+k*27,y=baseY+(twoRows?22:13.7);
    text(t,x,y,3.55);line(x+8,y+2,twoRows?27:16,.18,'#565b65')
   })
  }
  line(14,baseY+top-4.6,182,.28,'#434657');
  for(const raw of rows){
   const visible=printPlacement(raw,p);
   const {q,n,x,y,w,h,art}=visible;
   const left=visible.half&&x<50;
   if(left)line(104.5,baseY+y,.17,h+visible.gap,'#caced4');
   text(n+'.',x-2.4,baseY+y+visible.anchor,4.7,650,'right','#1a1a21','serif');
   ops.push({kind:'img',x,y:y+baseY,w,h,q:q.id,art,alt:q.title});
   guideOps(visible,p,ops,baseY);
   if(p.withSource)text(q.crop?'教材'+pName(q.page):label(q),left?101:194,baseY+y+h+3.3,2.85,400,'right','#696c74')
  }
  if(rows.some(r=>r.q.trueSize))rulerMark(line,text,36,baseY+size-7.5);
  text('人教版数学'+currentBook.name+'  ·  仅供个人学习使用',196,baseY+size-7.5,2.68,400,'right','#888995')
 }
 return ops
}
function layout(pages,pageIndex,p){
 const shortSheet=stripInfo(pages,p,p.copies);
 if(shortSheet)return stripOps(shortSheet,p);
 const items=pages[pageIndex],out=[];
 function text(t,x,y,size,weight=400,align='left',color='#16181f',family='sans'){out.push({kind:'text',t,x,y,size,weight,align,color,family})}
 function line(x,y,w,h=.18,color='#c2c5cc'){out.push({kind:'line',x,y,w,h,color})}
 const title=p.title.trim()||commonTitle;
 if(!pageIndex){
  const compact=items[0].head<=29,oneRow=items[0].head===21&&p.withName;
  if(oneRow)text(title,14,11.6,Math.min(5.7,75/Array.from(title).length),700);
  else text(title,105,compact?11.2:15.3,Math.min(compact?6.3:7.3,172/Array.from(title).length),700,'center');
  if(p.withName){
   ['班级','姓名','日期','得分'].forEach((t,i)=>{
    const x=oneRow?91+i*27:18+i*45,y=oneRow?12:compact?20.1:29;
    text(t,x,y,oneRow?3.55:3.85,400,'left','#3b3c44');
    line(x+(oneRow?8:11),y+2.1,oneRow?16:28,.18,'#64656c')
   });
  }
  line(14,compact?items[0].head-4.3:p.withName?35.6:24.8,182,.38,'#30323c');
 }else{
  text(title,14,9,Math.min(3.2,129/title.length),500,'left','#74767e');
  text(currentBook.name.slice(0,-2)+'数学  ·  '+currentBook.name.slice(-2),196,9,3.1,400,'right','#74767e');
  line(14,12.4,182);
 }
 for(const [j,raw] of items.entries()){
  const visible=printPlacement(raw,p);
  const {n,x,y,w,h,q,art,anchor,half}=visible;
  const left=half&&x<50;
  if(left){
   const other=items[j+1],top=Math.min(y,other.y),bottom=Math.max(y+raw.h+raw.gap,other.y+other.h+other.gap);
   line(104.5,top,.17,bottom-top,'#caced4')
  }
  text(n+'.',x-2.4,y+anchor,n>99?3.9:4.7,650,'right','#1a1a21','serif');
  out.push({kind:'img',x,y,w,h,q:q.id,art,alt:q.title});
  guideOps(visible,p,out);
  if(p.withSource)text(q.crop?'教材'+pName(q.page):label(q),left?101:194,y+h+3.1,2.85,400,'right','#696c74');
 }
 line(14,281,182);
 if(items.some(it=>it.q.trueSize))rulerMark(line,text,101,286);
 text('人教版数学'+currentBook.name+'  ·  仅供个人学习使用',14,286,2.75,400,'left','#81828c');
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
 return `<img style="${box}" data-print="${q}" data-art="${item.art||''}" alt="${esc(alt)}">`;
}
let latest=[],readySheets=Promise.resolve(),renderSeq=0;
function sizePaper(){
 const container=$('#sheets'); if(!container?.clientWidth)return;
 const scale=container.clientWidth/(210*mmToPx);
 $$('.sheet-outer',container).forEach(el=>{el.style.height=(297*mmToPx*scale)+'px';$('.sheet',el).style.transform='scale('+scale+')'})
}
function showPageCounts(sheets){
 // 每一档都按当前选题及手调留白计算，标出的页数与切换后的预览一致。
 $$('[data-gap]').forEach(btn=>{
  const gap=Number(btn.dataset.gap),on=gap===prefs.gap;
  const count=on?sheets.length:paginate(chosen,{...prefs,gap}).length;
  btn.setAttribute('aria-pressed',String(on));
  btn.classList.toggle('active',on);
  $('small',btn).textContent=count+' 页';
 });
 const totalPairs=sheets.flat().filter(it=>it.half&&it.x<50).length;
 const note=$('#pairInfo');
 note.hidden=!!(prefs.copies>1)||!totalPairs;
 note.textContent=totalPairs+' 组短题已并排。';
 $('#checkTip').textContent=prefs.copies>1?'点题面可放大核对':'点题面可放大、调留白';
 const cut=$('#cutPaper');
 const copies=[1,2,3].filter(n=>n===1||stripInfo(sheets,prefs,n));
 cut.hidden=copies.length===1;
 cut.innerHTML='<div class="cut-heading"><b>一张 A4</b><small>'+(prefs.copies>1?'按虚线剪开，每人一份':'这份练习一张纸能印 '+copies.at(-1)+' 份')+'</small></div><div class="cut-options">'+copies.map(n=>`<button data-copies="${n}" aria-pressed="${(prefs.copies||1)===n}">${n===1?'整页 1 份':n+' 份同题'}</button>`).join('')+'</div>';
 $$('[data-copies]',cut).forEach(btn=>btn.onclick=()=>{
  if(+btn.dataset.copies===1)delete prefs.copies;else prefs.copies=+btn.dataset.copies;
  persist();updatePaper()
 });
 $('#resetSpaces').hidden=!chosen.some(q=>prefs.spaces[q.id]!=null);
 const map=$('#pageMap'),scroll=map.scrollTop;
 map.innerHTML=sheets.map((sheet,i)=>`<button data-sheet="${i}" title="查看第 ${i+1} 页">第${i+1}页<b>${sheet.length} 题</b></button>`).join('');
 map.scrollTop=scroll;
}
function spaceControls(raw,p){
 const {q,x,y,h,gap,n,half}=printPlacement(raw,p);
 const mm=Math.round(raw.gap*10)/10;
 return `<div class="room" data-room="${mm}" style="left:${x-1}mm;right:auto;width:${half?79:173}mm;top:${y+h}mm;height:${Math.max(gap,6)}mm"><span>第 ${n} 题留白 ${mm} mm</span>${small('qspace',q.id+':-5','minus','减少第 '+n+' 题留白','',mm<=0)}${small('qspace',q.id+':5','plus','增加第 '+n+' 题留白','',mm>=answerLimit(q))}</div>`;
}
function updatePaper(){
 const view=$('#sheets');if(!view)return;
 const sheets=paginate(chosen,prefs),seq=++renderSeq;
 if(prefs.copies>1&&!stripInfo(sheets,prefs,prefs.copies)){
  delete prefs.copies;persist();toast('调整后放不下多份，已恢复整页排版')
 }
 latest=sheets.map((_,i)=>layout(sheets,i,prefs));
 $('#paperInfo').textContent=chosen.length+' 道题 · '+(prefs.copies>1?'一纸 '+prefs.copies+' 份':sheets.length+' 页 A4');
 showPageCounts(sheets);
 suggestPageMove(sheets,seq);
 view.classList.toggle('has-source',prefs.withSource);
 view.innerHTML=latest.map((ops,i)=>`<div class="sheet-outer"><section class="sheet" aria-label="试卷第 ${i+1} 页">${ops.map(onPaper).join('')}
 ${prefs.copies>1?'':sheets[i].map(it=>spaceControls(it,prefs)).join('')}</section></div>`).join('');
 sizePaper();
 const imgs=$$('[data-print]',view);
 for(const el of imgs){
  el.tabIndex=0;el.setAttribute('role','button');
  el.title=prefs.copies>1?'放大核对题目':'放大核对，调整答题空间';
  el.onclick=()=>openPaperItem(el);
  el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPaperItem(el)}}
 }
 readySheets=Promise.all(imgs.map(async el=>{
  el.src=await printBitmap(item(el.dataset.print),el.dataset.art);
  if(seq===renderSeq)await el.decode();
 })).then(()=>true).catch(()=>{if(seq===renderSeq)toast('题图未加载完整，请重新生成');return false});
}
function renderEditor(top=true){
 const scroll=$('.reorder',other)?.scrollTop||0;
 const showOptions=!top&&$('.adjust')?.classList.contains('expanded');
 view('edit');savePlace();
 other.innerHTML=`<div class="editor-head"><button class="return" data-act="editorBack">${icon('back')}${editorFrom==='review'?'返回配题':editorFrom==='library'?'我的试卷':'返回选题'}</button><h1>试卷预览</h1><span id="paperInfo" role="status"></span>
 <div class="export-btns"><button class="btn" data-act="save">${icon('save',17)}${editing?'保存修改':'保存试卷'}</button>${editing?'<button class="save-as" data-act="saveAs">另存一份</button>':''}
 <button class="btn" data-act="print">${icon('print',17)}打印</button>
 <button class="btn primary" data-act="download">${icon('download',17)}下载 PDF</button></div></div>
 <div class="editor"><aside class="panel adjust${showOptions?' expanded':''}">
 <div class="mobile-setting"><button id="toggleAdjust" aria-expanded="${!!showOptions}">${icon('settings',16)}<b>${showOptions?'收起设置':'排版与题序'}</b>${icon('down',12)}</button><button class="text-btn" data-act="record">${icon('flag',15)}按题号记错题</button></div>
 <div class="paper-options"><h2>${icon('settings')}试卷设置</h2>
 <label class="field">试卷标题<input id="paperTitle" maxlength="36" value="${esc(prefs.title)}" placeholder="${commonTitle}"></label>
 <div class="field layout-modes"><div class="layout-label">自动排版<button id="resetSpaces" hidden>重置单题留白</button></div>
 <div class="gap-options" role="group" aria-label="排版与答题空间">${paperModes.map(m=>`<button class="btn" data-gap="${m.gap}">${m.name}<small></small></button>`).join('')}</div>
 <div id="pageMap" aria-label="各页题数，点击跳转"></div><div id="cutPaper" hidden></div><div id="saveSheet" hidden></div><small id="checkTip"></small></div>
 <div class="field-inline"><label><input type="checkbox" id="withName" ${prefs.withName?'checked':''}>姓名栏</label><label><input type="checkbox" id="withSource" ${prefs.withSource?'checked':''}>标注出处</label><label title="相邻的短题合适时左右并排，长题和大图自动通栏"><input type="checkbox" id="columns" ${prefs.columns===false?'':'checked'}>短题并排</label><label title="${esc(currentBook.guides||'为答题区添加浅色辅助线')}"><input type="checkbox" id="guides" ${prefs.guides===false?'':'checked'}>答题辅助线</label></div>
 <p class="hint${chosen.some(q=>q.appendix||q.trueSize)?' print-alert':''}"><span id="pairInfo" hidden></span>${workHint(chosen)?workHint(chosen)+'。':''}<span class="paper-hint-action">点题面可放大、调留白。</span>${esc(printNotes(chosen))}${appendixButton(chosen)}</p></div>
 <div class="edit-heading"><b>题目顺序</b><button class="text-btn" data-act="record">${icon('flag',15)}按题号记错题</button></div>
 <div class="reorder">${chosen.map((q,i)=>row(q,i,true)).join('')}</div></aside>
 <div id="sheets"></div></div>`;
 $('#toggleAdjust').onclick=()=>{
  const open=$('.adjust').classList.toggle('expanded');
  $('#toggleAdjust').setAttribute('aria-expanded',open);
  $('#toggleAdjust b').textContent=open?'收起设置':'排版与题序'
 };
 $('#paperTitle').oninput=e=>{prefs.title=e.target.value;persist();updatePaper()};
 ['withName','withSource','columns','guides'].forEach(k=>$('#'+k).onchange=e=>{prefs[k]=e.target.checked;persist();updatePaper()});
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
 clearDeck();try{window.print();markUsed([{list:chosen,options:prefs}],'print')}finally{document.title=orig}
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
 try{
  if(!(await readySheets))throw Error('缺少题图');
  await makeDownload(prefs.title.trim()||commonTitle,latest,$('#sheets'));markUsed([{list:chosen,options:prefs}],'pdf')
 }catch(error){modal.close();toast('未能生成 PDF，请检查题图后重试')}
}
async function makeDownload(title,operations,scope){
 popup('正在生成 PDF','<p class="confirm" id="progress">正在读取原题…</p>','busy');
 await document.fonts.ready;
  const out=makePDF(title),c=document.createElement('canvas'),dpi=300;
  c.width=Math.round(210*dpi/25.4);c.height=Math.round(297*dpi/25.4);
  const ctx=c.getContext('2d',{alpha:false});
  ctx.scale(c.width/210,c.height/297);ctx.imageSmoothingQuality='high';
  const pictures=$$('[data-print]',scope);let imageIndex=0;
  for(let i=0;i<operations.length;i++){
   $('#progress').textContent='正在排版第 '+(i+1)+' 页，共 '+operations.length+' 页';
   ctx.fillStyle='white';ctx.fillRect(0,0,210,297);
   for(const m of operations[i]){
    if(m.kind==='img'){
     const img=pictures[imageIndex++];
     if(!img?.naturalWidth||img.dataset.print!==m.q||img.dataset.art!==(m.art||''))throw Error('题图尚未准备好');
     ctx.drawImage(img,m.x,m.y,m.w,m.h)
    }
    else if(m.kind==='line'){ctx.fillStyle=m.color;ctx.fillRect(m.x,m.y,m.w,m.h)}
    else {ctx.fillStyle=m.color;ctx.font=m.weight+' '+(m.size*10)+'px '+fontStack(m.family);ctx.textAlign=m.align;ctx.textBaseline='middle';ctx.save();ctx.scale(.1,.1);ctx.fillText(m.t,m.x*10,m.y*10);ctx.restore()}
   }
   const jpg=await new Promise(res=>c.toBlob(res,'image/jpeg',.95));out.add(new Uint8Array(await jpg.arrayBuffer()),c.width,c.height)
  }
  c.width=1;c.height=1;
  const url=URL.createObjectURL(out.finish()),a=document.createElement('a');a.href=url;
  a.download=title.replace(/[\\/:*?"<>|]/g,'_')+'.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),90000);modal.close();toast('PDF 已生成，共 '+operations.length+' 页')
}

// 分栏使用原字形，坐标来自经逐块核对的学生版图片。网页、打印和 PDF 使用同一张题图。
const printCache=new Map();
async function printBitmap(q,style){
 if(!style)return bitmap(q);
 const key=q.id+'/'+style;
 if(printCache.has(key))return printCache.get(key);
 const flow=window.BOOK.flow,im=new Image();
 im.src=await bitmap(q);await im.decode();
 if(im.naturalWidth!==Math.round(q.w*4)||im.naturalHeight!==Math.round(q.h*4))throw Error('题图尺寸有变');
 const board=document.createElement('canvas');
 const spec=flow[style]?.[q.id];
 let rects;
 if(spec){
  board.width=spec.w;board.height=spec.h;rects=spec.r
 }else{
  const cuts=flow.rows[q.id],extra=Number(style.slice(1));
  if(!cuts||style[0]!=='r'||!Number.isInteger(extra)||extra<0||extra>1600)throw Error('行距有误');
  board.width=im.naturalWidth;board.height=im.naturalHeight+extra*cuts.length;
  let from=0;
  rects=[...cuts,im.naturalHeight].map((to,j)=>{
   const slice=[0,from,board.width,to-from,0,from+extra*j];from=to;return slice
  });
 }
 const cx=board.getContext('2d',{alpha:false});
 cx.fillStyle='#fff';cx.fillRect(0,0,board.width,board.height);
 cx.imageSmoothingQuality='high';
 for(const [x,y,w,h,dx,dy,dw=w,dh=h] of rects)cx.drawImage(im,x,y,w,h,dx,dy,dw,dh);
 const url=board.toDataURL('image/png');
 board.width=board.height=1;
 if(!url.startsWith('data:image/png;'))throw Error('排版失败');
 if(printCache.size>=32)printCache.delete(printCache.keys().next().value);
 printCache.set(key,url);return url
}
// 只在题干外添加学生书写用的方格、数对空位或横线。整题高度和题号不会因辅助线变化。
function guideOps(it,p,out,baseY=0){
 const {x,y,h,q,gap,half}=it;
 if(p.guides===false||q.crop)return;
 const t=y+h+baseY+(p.withSource?5.6:1.5),width=half?77:168;
 const room=y+h+baseY+gap-t;
 const ink='#c6ccd4';
 const grid=paperRules[q.id]?.vertical;
 if(grid){
  // 在对应的每一道算式下面给出浅色对位格。横向按原题每列的位置排，纵向按实际可用高度排。
  const [count,rows]=grid,columns=5;
  const cellGrid=(top,mm)=>{
   const pitch=Math.min(7.2,(mm-.75)/3,(it.w-(count-1)*3.8)/count/columns);
   if(pitch<5.15)return;
   const gw=columns*pitch,gh=3*pitch;
   for(let i=0;i<count;i++){
    const start=x+(it.w-gw)*i/(count-1);
    for(let c=0;c<=columns;c++)line(start+c*pitch,top,.14,gh+.14,'#c8cdd6');
    for(let j=0;j<=3;j++)line(start,top+j*pitch,gw,.14,'#c8cdd6')
   }
  };
  if(rows>1&&it.art?.[0]==='r'){
   const factor=it.w/(q.w*4),cut=window.BOOK.flow.rows[q.id][0],space=Number(it.art.slice(1))*factor;
   cellGrid(y+baseY+cut*factor,space)
  }
  cellGrid(t+.5,room-.5);
  return
 }
 function line(x,y,w,h=.15,color=ink){out.push({kind:'line',x,y,w,h,color})}
 if(it.side||(q.id==='q114_3'&&it.w<=134&&it.h>=157&&room>=8)){
  // 资料题第（1）问逐年填写，表内不提供任何计算结果。
  const left=160.5,right=194,start=y+baseY+1,step=11.6;
  const note=(t,x,y,size=3.3,weight=400)=>out.push({kind:'text',t,x,y,size,align:'center',color:'#414655',weight,family:'sans'});
  note('第（1）问',177,start+3,3.35,600);
  const top=start+8;
  for(let j=0;j<=9;j++)line(left,top+j*step,right-left,.18,'#abb1bc');
  for(const x of [left,left+12,right])line(x,top,.18,9*step,'#abb1bc');
  note('年份',left+6,top+step/2);note('处理率',left+22.7,top+step/2);
  for(let j=0;j<8;j++)note(String(2017+j),left+6,top+step*(j+1.5));
  for(let j=1;j<=4;j++)line(left,top+9*step+j*11,right-left,.14);
  return
 }
 if(q.id==='q114_3'&&room>=26){
  // 资料题通栏时，把八年空表横排在题下。表内没有答案，也不会增加页数。
  const pad=1.4,step=width/9,rowH=Math.min(12,(room-pad-1)/2.16);
  const note=(str,x,y)=>out.push({kind:'text',t:str,x,y,size:3.55,weight:400,align:'center',color:'#515868',family:'sans'});
  for(let j=0;j<=9;j++)line(x+step*j,t+pad,.17,rowH*2+.17,'#bbc2cd');
  for(let j=0;j<=2;j++)line(x,t+pad+rowH*j,width,.17,'#bbc2cd');
  for(let j=0;j<9;j++)note(j?String(2016+j):'年份',x+step*(j+.5),t+pad+rowH/2);
  note('处理率',x+step/2,t+pad+rowH*1.5);
  for(let dy=pad+rowH*2+11;dy<room-1;dy+=11)line(x,t+dy,width,.135,'#d3d7de');
  return
 }
 if(q.id==='q4_3'&&room>=17){
  const w=half?75:160,h=Math.floor((room-2)/5)*5;
  for(let a=0;a<=w;a+=5)line(x+a,t+1,.16,h+.16);
  for(let b=0;b<=h;b+=5)line(x,t+1+b,w);
  return
 }
 if(q.id==='q111_2'&&room>=28){
  const pitch=Math.min(19,room/3);
  for(let j=0;j<12;j++){
   const left=x+2+j%4*42,top=t+(Math.floor(j/4)+.61)*pitch;
   out.push({kind:'text',x:left,y:top,t:'（         ，         ）',size:4.2,weight:400,align:'left',color:'#7f8593',family:'sans'})
  }
  return
 }
 if(q.id==='q15_2'&&room>76){
  const h=room-28;
  for(const dx of [0,width])for(const dy of [0,h]){
   line(x+dx-(dx?4:0),t+dy,4);
   line(x+dx,t+dy-(dy?4:0),.15,4)
  }
  for(let j=1;j<=2;j++)line(x,t+h+j*12,width);
  return
 }
 if(q.drawingMm||it.inline||room<(half?20:32)||q.type==='计算题'||window.BOOK.flow?.rows?.[q.id]||q.type==='判断题')return;
 if(!['解决问题','其他'].includes(q.type)&&!alsoWrite.has(q.id)&&!longAnswers.has(q.id))return;
 const lines=Math.min(7,Math.floor((room+(half?2:0))/11)),pitch=half?11:(room-2)/lines;
 // 并排短题从共同的底边向上画，左右答题线尽量对齐。
 for(let j=0;j<lines;j++)line(x,t+room-2-j*pitch,width,.135,'#d3d7de')
}
// 预览或直打时才采用题篮提示的方案。卷面、保存和批改依据同一组题号。
function appliedBalance(){
 const a=prefs.autoShift;
 return a&&Number.isInteger(a.from)&&Number.isInteger(a.to)&&a.from>=0&&a.to>=0&&
  a.from<chosen.length&&a.to<chosen.length&&Array.isArray(a.ids)&&a.ids.length===chosen.length&&
  chosen.every((q,i)=>a.ids[i]===q.id)?a:null
}
function orderText(shift){
 return '第 '+(shift.from+1)+' 题移到第 '+(shift.to+1)+' 题'
}
function proposedBalance(pages){
 if(editing||appliedBalance())return null;
 return balanceProposal(chosen,prefs,pages)
}
function useBalance(change){
 chosen.splice(0,chosen.length,...change.list);
 prefs.autoShift={from:change.from,to:change.to,ids:chosen.map(q=>q.id)};
 delete prefs.orderPin;
 paperMove=null;
 persist()
}
function prepareSelection(){
 const change=proposedBalance();
 if(!change)return false;
 useBalance(change);
 return true
}
function preserveOrder(){
 delete prefs.autoShift;
 prefs.orderPin=true;
 paperMove=null
}
function undoBalance(){
 const at=appliedBalance();
 if(!at)return;
 const [q]=chosen.splice(at.to,1);
 chosen.splice(at.from,0,q);
 preserveOrder();refresh()
}
function basketBalance(auto){
 const done=appliedBalance();
 if(!auto&&!done)return '';
 return '<div class="basket-balance"><span>'+(done?'已调序 · ':'排版时')+orderText(done||auto)+'</span><button data-act="'+(done?'undoBalance':'lockOrder')+'">'+(done?'恢复原序':'保持原序')+'</button></div>'
}
// 生成后保留实际顺序。需要再改题序时，先提示移动位置。
let paperMove=null;
function suggestPageMove(pages,seq){
 const el=$('#saveSheet');
 el.hidden=true;el.replaceChildren();
 const source=[...chosen],opt={...prefs,spaces:{...prefs.spaces}};
 const active=()=>seq===renderSeq&&el.isConnected&&screen==='edit';
 const shift=appliedBalance();
 if(shift){
  el.hidden=false;
  el.innerHTML='<span>自动均衡 · '+orderText(shift)+'</span><button>恢复原序</button>';
  $('button',el).onclick=()=>{if(active())undoBalance()};
  return
 }
 if(paperMove?.after.length===source.length&&source.every((q,k)=>paperMove.after[k]===q)){
  el.hidden=false;
  el.innerHTML='<span>已将第 '+paperMove.from+' 题移至第 '+paperMove.to+' 题</span><button>恢复原序</button>';
  $('button',el).onclick=()=>{
   if(!active())return;
   chosen.splice(0,chosen.length,...paperMove.before);paperMove=null;refresh();
  };
  return
 }
 paperMove=null;
 const n=source.length;
 if(n<3||pages.length<2||opt.copies>1)return;
 const retry=balanceProposal(source,{...opt,orderPin:false},pages);
 if(retry){
  el.hidden=false;
  el.innerHTML='<span>'+orderText(retry)+'</span><button>'+(retry.saved?'调序省 '+retry.saved+' 页':'均衡分页')+'</button>';
  $('button',el).onclick=()=>{if(active()){useBalance(retry);refresh()}};
  return
 }
 const starts=pages.map(p=>p[0].n-1),bounds=new Set(starts.flatMap(k=>[k-1,k,k+1]));
 // 优先尝试相邻的移动。大卷分小批试排，打字、换档和滚动仍可立即响应。
 function* moves(){
  for(let d=1;d<n;d++)for(let i=0;i<n-d;i++){
   const j=i+d;
   if(n>25&&!bounds.has(i)&&!bounds.has(j))continue;
   yield [i,j];
   if(d>1)yield [j,i]
  }
 }
 const candidates=moves();
 let budget=0;
 function step(){
  if(!active())return;
  const began=performance.now();
  do{
   const next=candidates.next();
   if(next.done||budget>185)return;
   const [from,to]=next.value;
   const list=source.slice();list.splice(to,0,list.splice(from,1)[0]);
   const result=paginate(list,opt);
   if(result.length<pages.length){
    const saved=pages.length-result.length;
    el.hidden=false;
    el.innerHTML='<span>第 '+(from+1)+' 题移到第 '+(to+1)+' 题</span><button>调序省 '+saved+' 页</button>';
    $('button',el).onclick=()=>{
     if(!active())return;
     preserveOrder();paperMove={before:source,after:list,from:from+1,to:to+1};
     chosen.splice(0,n,...list);refresh();
     toast('题目不变，已从 '+pages.length+' 页排到 '+result.length+' 页')
    };
    return
   }
  }while(performance.now()-began<6);
  budget+=performance.now()-began;
  setTimeout(step,16)
 }
 setTimeout(step,90)
}
// 点击纸面题图校对原题。调节时先试排，确认后才改变题篮的打印设置。
function openPaperItem(image){
 const q=item(image.dataset.print),pos=chosen.indexOf(q);
 if(pos===-1)return;
 const id=q.id,before=prefs.spaces[id],copies=prefs.copies>1,max=answerLimit(q);
 let amount=before??null,current=0;
 const desc=copies?'同一张纸上每份题目相同，切回整页后可以调整答题空间。':
   q.drawingMm?'作图建议至少留 '+q.drawingMm+' 毫米。':
   window.BOOK.flow?.rows?.[id]?'答题空间会分到各排算式下方。':'调整后会重新计算整份试卷的页数。';
 popup('第 '+(pos+1)+' 题 · '+(q.crop?'课本选区':pName(q.page)),
 `<div class="paper-check"><img alt="${esc(q.title)}"></div>
 <div class="check-note"><span>${esc(desc)}</span><button id="magnify" aria-pressed="false">放大</button></div>
 ${copies?'':`<div class="room-test"><button id="lessRoom" aria-label="减少五毫米">${icon('minus',18)}</button>
 <div><b id="roomValue"></b><small id="roomPlan"></small></div><button id="moreRoom" aria-label="增加五毫米">${icon('plus',18)}</button></div>
 <div class="footbtn"><button class="btn" id="autoRoom">自动分配</button><button class="btn primary" id="useRoom">确定</button></div>`}`,
 'sheet-check');
 const pic=$('.paper-check img');
 pic.src=image.src;
 bitmap(q).then(src=>{if(pic.isConnected)pic.src=src}).catch(()=>{});
 $('#magnify').onclick=e=>{
  const on=pic.parentElement.classList.toggle('zoomed');
  e.currentTarget.textContent=on?'适宽':'放大';e.currentTarget.setAttribute('aria-pressed',String(on))
 };
 if(copies)return;
 function show(next){
  amount=next==null?null:Math.min(max,Math.max(0,next));
  const opt={...prefs,spaces:{...prefs.spaces}};
  if(amount==null)delete opt.spaces[id];else opt.spaces[id]=amount;
  const pages=paginate(chosen,opt),index=pages.findIndex(p=>p.some(it=>it.id===id));
  const it=pages[index].find(it=>it.id===id);
  current=Math.round(it.gap*10)/10;
  $('#roomValue').textContent=(amount==null?'自动留白 ':'留白 ')+current+' 毫米';
  $('#roomPlan').textContent='位于第 '+(index+1)+' 页 · 全卷 '+pages.length+' 页';
  $('#lessRoom').disabled=current<=0;$('#moreRoom').disabled=current>=max;
  $('#autoRoom').disabled=amount==null
 }
 $('#lessRoom').onclick=()=>show(Math.round((current-5)*10)/10);
 $('#moreRoom').onclick=()=>show(Math.round((current+5)*10)/10);
 $('#autoRoom').onclick=()=>show(null);
 $('#useRoom').onclick=()=>{
  modal.close();
  if((before??null)===amount)return;
  if(amount==null)delete prefs.spaces[id];else prefs.spaces[id]=amount;
  persist();updatePaper();
  const target=$$('[data-print]',$('#sheets'))[pos];
  if(target)target.scrollIntoView({block:'center'})
 };
 show(amount)
}

;
'use strict';
// 复习资料、教学标记与学生卷彼此独立。浏览器只保存题号，老师可用班级或小组做区分。
const teachKey=teacherStore(currentBook), lessons=window.BOOK.review;
let teacher={groups:[{id:'class',name:'全班',items:[]}],group:'class',recent:[],lastPage:0,printed:[],outbox:[]};
try{
 const data=JSON.parse(localStorage.getItem(teachKey));
 if(data?.groups?.length)Object.assign(teacher,data);
}catch{}
function rememberTeacher(){
 try{localStorage.setItem(teachKey,JSON.stringify(teacher));return true}
 catch{toast('浏览器未保存本次改动，请检查存储空间。');return false}
}
const meta=q=>lessons.items[q?.id]||{topic:'手动框选',skill:'手动框选',level:0,use:'框选',hint:'请核对框内是否含有解答或缺少条件'};
const levelName=['','基础','巩固','综合'];
function bookGroup(){return teacher.groups.find(g=>g.id===teacher.group)||teacher.groups[0]}
function mistakes(g=bookGroup()){return g.items.map(id=>byId.get(id)).filter(Boolean)}
function isWrong(id){return bookGroup().items.includes(id)}
function listName(g=bookGroup()){return esc(g.name)}
function historyIds(){return new Set([...teacher.printed,...papers.flatMap(p=>p.items.filter(x=>typeof x==='string'))])}
function useNote(q){
 const {use}=meta(q);
 return use==='独立'?'':use==='工具'?'需作图工具':use==='活动'?'需实践或合作':use==='依赖'?'请核对材料':'框选原图';
}
function printNotes(list){
 const m=list.filter(q=>meta(q).use!=='独立');
 const notes=m.filter(q=>!q.appendix).map(q=>q.crop?'框选图请避开答案':q.id==='q87_1'?'价签较小，建议对照纸书':q.id==='q6_3'?'请备中国地图':useNote(q));
 if(list.some(q=>q.trueSize))notes.push('按实际大小（100%）打印，核对页脚 5 厘米标线');
 if(list.some(q=>q.appendix))notes.push('剪纸附页需另印，建议单面打印');
 return [...new Set(notes)].join(' · ');
}
function appendixButton(list,pages=[]){
 const needed=[...new Set(list.map(q=>q.appendix).concat(pages))].filter(n=>n&&qs.some(q=>q.appendix===n)).sort((a,b)=>a-b);
 if(!needed.length)return '';
 const name=needed.map(n=>pName(n).replace('附页 ','')).join('、');
 return `<button class="text-btn appendix-btn" ${act('appendix',needed.join(','))}>${icon('download',15)}下载附页 ${name} PDF</button>`;
}
async function downloadAppendix(v){
 const numbers=[...new Set(v.split(',').map(Number))].filter(n=>qs.some(q=>q.appendix===n));
 if(!numbers.length||preparingPaper)return;
 preparingPaper=true;
 const resume=modal.open&&$('#yesBtn')?$('#yesBtn')._resume:null;
 try{
  popup('准备剪纸附页','<p class="confirm">正在读取教材附页…</p>','busy');
  const scope=document.createElement('div'),ops=[];
  for(const n of numbers){
   const img=new Image(),id='p'+(n+4);
   img.src=await art(id);img.dataset.print=id;img.dataset.art='';
   await img.decode();scope.append(img);
   const s=Math.min(188/img.naturalWidth,273/img.naturalHeight);
   const w=img.naturalWidth*s,h=img.naturalHeight*s;
   ops.push([{kind:'img',q:id,x:(210-w)/2,y:(297-h)/2,w,h}])
  }
  await makeDownload(currentBook.name+'数学 · '+numbers.map(pName).join('、'),ops,scope)
 }catch{
  modal.close();toast('附页读取失败，请重试')
 }finally{preparingPaper=false;if(resume)resume()}
}
function wrongBtn(q){
 if(!q||q.crop)return '';
 const on=isWrong(q.id);
 return `<button class="err-btn ${on?'is-marked':''}" ${act('wrong',q.id)} aria-pressed="${on}" title="${on?'移出':'记入'}${listName()}错题本">${icon('flag',15)}${on?'已记入':'记错题'}</button>`;
}
function teacherTag(q){
 const m=meta(q);
 return `<span class="lv lv${m.level}">${m.level?levelName[m.level]:'框选'}</span>`;
}
function topicTag(q){
 const m=meta(q);
 return `<div class="topic-tag">${teacherTag(q)}<button class="topic-name" ${act('hint',q.id)} title="查看考点与易错点">${esc(m.topic)}</button>${useNote(q)?`<span class="need">${useNote(q)}</span>`:''}</div>`;
}
function cardFoot(q){
 return `<div class="card-foot">${topicTag(q)}<div class="card-action">${wrongBtn(q)}<button class="peer-btn" ${act('related',q.id)}>${icon('layers',15)}同类题</button></div></div>`
}
function syncMarks(){
 $$('.err-btn').forEach(el=>{const q=byId.get(el.dataset.v);if(q)el.outerHTML=wrongBtn(q)});
 $$('[data-err-count]').forEach(el=>el.textContent=bookGroup().items.length||'');
 $$('[data-err-group]').forEach(el=>el.textContent=bookGroup().name);
 if(screen==='home'){
  if(mode==='book')updatePageMarks();
  else if(kind==='@wrong'||teacher.groups.length>1||$('.match-info'))drawStage()
 }
 if(screen==='review'){
  const cnt=mistakes().length,btn=$('[data-source-pick="wrong"]');
  if(btn)btn.innerHTML='错题本'+(cnt?'<small>'+cnt+'</small>':'');
  if(plan.src==='wrong'){
   if(plan.noteGroup!==bookGroup().id)plan.seeds=null;
   else if(plan.seeds)plan.seeds=plan.seeds.filter(id=>isWrong(id));
   if(!plan.seeds?.length&&cnt)plan.seeds=null;
   renderReview();
  }
 }
}
function setWrong(q,force){
 if(!q||q.crop)return;
 const g=bookGroup(),before=g.items.slice(),on=force??!before.includes(q.id);
 g.items=on?[q.id,...before.filter(k=>k!==q.id)]:before.filter(k=>k!==q.id);
 if(!rememberTeacher()){g.items=before;return}
 syncMarks();
 toast(on?`已记入「${g.name}」错题本`:'已移出错题本',()=>{
   const rest=g.items.filter(k=>k!==q.id);
   if(before.includes(q.id))rest.splice(before.indexOf(q.id),0,q.id);
   g.items=rest;rememberTeacher();syncMarks()
 });
}
function groupMenu(){
 return `<div class="group-bar"><span>错题本</span><label class="select-wrap"><select aria-label="选择错题本" id="groupSelect">${teacher.groups.map(g=>`<option value="${g.id}" ${bookGroup()===g?'selected':''}>${listName(g)}（${g.items.length}）</option>`).join('')}</select>${icon('down',14)}</label><button class="text-btn" data-local="add">${icon('plus',16)}新建</button></div>`
}
function editGroup(next,rename=false){
 const g=bookGroup();
 popup(rename?'修改错题本名称':'新建错题本',`<form id="groupForm" class="form-grid"><label>班级、小组或学生代号<input id="groupTitle" placeholder="例如 六（2）班、周三小组" value="${rename?listName(g):''}" required maxlength="18" autocomplete="off"></label><p class="hint" id="groupNote">仅保存在这台设备的浏览器内，名称不会印在卷上。</p><div class="footbtn"><button class="btn" type="button" id="cancelGroup">取消</button><button type="submit" class="btn primary">${rename?'保存':'新建并使用'}</button></div></form>`);
 $('#cancelGroup').onclick=()=>next();
 const field=$('#groupTitle');field.focus();field.select();
 $('#groupForm').onsubmit=e=>{
  e.preventDefault();const name=field.value.trim();
  if(!name||teacher.groups.some(x=>x.name===name&&(!rename||x!==g))){$('#groupNote').textContent='请输入一个不重复的名称。';return}
  if(rename)g.name=name;
  else{teacher.group=uid();teacher.groups.push({id:teacher.group,name,items:[]})}
  rememberTeacher();syncMarks();next();
 };
}
function wireGroup(rerender){
 $('#groupSelect').onchange=e=>{teacher.group=e.target.value;rememberTeacher();syncMarks();rerender()};
 $('[data-local="add"]').onclick=()=>editGroup(rerender);
}
function manageGroups(onDone=()=>{modal.close();syncMarks()}){
 const g=bookGroup();
 popup('选择错题本',`${groupMenu()}<div class="group-row"><p class="hint">之后点「记错题」会记到这里。班级、小组和个人可分开记录，名称只供老师查看。</p>
 <div class="footbtn"><button class="text-btn" id="renameGroup">改名</button>${teacher.groups.length>1?'<button class="text-btn red" id="deleteGroup">删除本册记录</button>':''}<button class="btn primary" id="useGroup">使用这个错题本</button></div></div>`);
 const again=()=>manageGroups(onDone);wireGroup(again);
 $('#renameGroup').onclick=()=>editGroup(again,true);
 if($('#deleteGroup'))$('#deleteGroup').onclick=()=>ask('删除这个错题本？',`将移除「${listName(g)}」和其中 ${g.items.length} 条记录。已保存试卷不受影响。`,'确认删除',()=>{
  teacher.groups=teacher.groups.filter(a=>a!==g);teacher.group=teacher.groups[0].id;rememberTeacher();syncMarks();again();
 });
 $('#useGroup').onclick=onDone;
}
function recordByNumber(id=''){
 const rec=id?[...papers,...teacher.outbox,...samples].find(p=>p.id===id):null;
 if(id&&!rec)return;
 const list=rec?rec.items.map(k=>typeof k==='string'?byId.get(k):k):chosen;
 if(!list.length)return;
 const selectedIds=new Set();
 function render(){
  popup('按卷面题号记错题',`${groupMenu()}<h3 class="dialog-title">${esc((rec?rec.prefs:prefs).title||commonTitle)}</h3>
  <p class="hint">勾选学生做错的题号，按这张卷的顺序记录。${list.some(q=>q?.crop)?'手动框选题没有对应的考点，不能记入。':''}</p>
  <div class="number-grid">${list.map((q,i)=>`<button data-pos="${i}" aria-pressed="${!!q&&selectedIds.has(q.id)}" ${!q||q.crop?'disabled':''}>${i+1}</button>`).join('')}</div>
  <div class="num-preview"></div>
  <div class="dialog-actions"><button id="writeMistakes" class="btn">记入错题本</button><button class="btn primary" id="practiceMistakes">记下并重练</button></div>`,'note-dialog');
  wireGroup(render);
  function update(){
   const arr=list.filter(q=>q&&selectedIds.has(q.id));
   $('.num-preview').innerHTML=arr.map(q=>`<div><b>第 ${list.indexOf(q)+1} 题</b> ${esc(q.title)} <small>P${q.page}</small></div>`).join('')||'<span>选中的题会在这里显示</span>';
   $('#writeMistakes').disabled=$('#practiceMistakes').disabled=!arr.length;
  }
  $$('.number-grid [data-pos]').forEach(btn=>btn.onclick=()=>{
   const q=list[+btn.dataset.pos];if(selectedIds.has(q.id))selectedIds.delete(q.id);else selectedIds.add(q.id);
   btn.setAttribute('aria-pressed',selectedIds.has(q.id));update()
  });
  function save(go){
   const g=bookGroup(),ids=list.filter(q=>q&&selectedIds.has(q.id)).map(q=>q.id);
   g.items=[...new Set([...ids,...g.items])];
   if(!rememberTeacher())return;
   modal.close();syncMarks();
   if(go)openReview('wrong',ids);
   else toast(`已记入「${g.name}」错题本，共选 ${ids.length} 题`);
  }
  $('#writeMistakes').onclick=()=>save(false);
  $('#practiceMistakes').onclick=()=>save(true);update();
 }
 render();
}
function compactPage(q){
 if(q.crop)return '框选';
 return (isExample(q)?'例':q.section==='做一做'?'做':q.section.startsWith('练习')?'':'题')+q.num
}
function markLabel(q){
 return `${q.section==='做一做'?'做一做 ':isExample(q)?'例 ':q.section.startsWith('练习')?'第 ':q.section+' '}${q.num}${isExample(q)?'':' 题'}`;
}
let flagMode=false, touchFlip=null,ignoreBookTap=0;
function seenPage(n){
 if(n<1||n>jumpMax)return;
 teacher.lastPage=n;
 teacher.recent=[n,...teacher.recent.filter(k=>k!==n)].slice(0,8);rememberTeacher();
 if(mode==='list'&&$('.fast-track'))$('.fast-track').outerHTML=teacherShortcuts()
}
function pageStrip(arr,side=false){
 return `<div class="page-strip"><div class="page-picks" aria-label="按书上题号选择">${arr.map(q=>`<button data-spot="${q.id}" ${act('bookPick',q.id)} title="${esc(label(q)+' · '+q.title)}" aria-label="${esc(label(q))}" ${flagMode&&q.crop?'disabled':''}>${compactPage(q)}</button>`).join('')||'<span>这页没有编号题</span>'}</div>
 ${side?'':`<button class="flag-mode" ${act('flagMode')} aria-pressed="${flagMode}">${icon('flag',15)}${flagMode?'结束记录':'记错题'}</button>`}</div>`;
}
function updatePageMarks(){
 const toggle=el=>{
  const id=el.dataset.hit||el.dataset.spot,on=flagMode?isWrong(id):selected(id);
  el.classList.toggle('selected',on);el.setAttribute('aria-pressed',on);
  if(el.dataset.hit&&el.firstElementChild)el.firstElementChild.innerHTML=icon(on?'check':flagMode?'flag':'plus',13);
 };
 $$('#stage [data-spot],#stage [data-hit]').forEach(toggle);
 const info=$('.reader-note');
 if(info&&!cropMode){
  const arr=visible(),n=mistakes().length;
  const back=$('#retrainFromBook');
  if(back){back.textContent=n?'重练 '+n+' 题':'去错题本';back.title='打开「'+bookGroup().name+'」错题本'}
  const practice=$('#flagPractice');
  if(practice){practice.disabled=!n;practice.innerHTML=icon('target',16)+'错题重练 · '+n+'题'}
  info.innerHTML=flagMode?`<span>记入</span><button class="text-btn" data-act="groups"><b>${listName()}</b> ${icon('down',13)}</button><span>点题号记错 · 不进题篮</span>`:
   arr.length?`<span>${useSpread()?'点页码放大 · 点击题号选题':'点题框或题号选题'}${arr.some(isExample)?' · 例题已去解答':''}</span><span class="reader-tip">左右滑动翻页</span><span class="kbd-tip">← → 翻页</span>`:useSpread()?'点页码放大后可框选题目':'可用手动框选取题，注意避开解答。';
  if(!flagMode){
   const button=appendixButton(arr,useSpread()?spreadNumbers():[page]);
   if(button)info.innerHTML=(arr.length?'<span>点题号选题</span>':'')+button
  }
 }
}
function bookButton(id){
 if(ignoreBookTap>performance.now()||cropMode)return;
 if(flagMode)setWrong(item(id));else toggle(item(id))
}
function bindPageGestures(){
 const el=$('.paper-scroll');if(!el)return;
 el.addEventListener('touchstart',e=>{
  touchFlip=null;
  if(e.touches.length!==1||cropMode||zoom>100||(window.visualViewport?.scale||1)>1.02)return;
  const t=e.touches[0];
  if(t.clientX<22||t.clientX>innerWidth-22)return;
  touchFlip={x:t.clientX,y:t.clientY,time:performance.now(),from:page};
 },{passive:true});
 el.addEventListener('touchmove',e=>{
  if(e.touches.length!==1)touchFlip=null;
 },{passive:true});
 el.addEventListener('touchcancel',()=>touchFlip=null);
 el.addEventListener('touchend',e=>{
  const start=touchFlip;touchFlip=null;
  if(!start||e.touches.length||start.from!==page||performance.now()-start.time>900||!e.changedTouches.length)return;
  const t=e.changedTouches[0],dx=t.clientX-start.x,dy=t.clientY-start.y;
  if(Math.abs(dx)<52||Math.abs(dx)<1.7*Math.abs(dy))return;
  if(e.cancelable)e.preventDefault();
  ignoreBookTap=performance.now()+260;
  goto(page+(dx<0?1:-1))
 },{passive:false})
}
function pagePicker(){
 const p=mode==='book'?page:teacher.lastPage||visible()[0]?.page||currentBook.first;
 const marking=mode==='book'&&flagMode;
 const quick=(title,ids)=>ids.length?`<section><h3>${title}</h3><div class="jump-links">${ids.map(n=>`<button class="pg-key ${n===p?'now':''}" ${act('goto',n)}>P${n}</button>`).join('')}</div></section>`:'';
 const pickedPages=()=>[...new Set((marking?mistakes():chosen).flatMap(q=>q.boxes.map(box=>box[0])))].sort((a,b)=>a-b);
 popup('翻到课本第几页？',`${marking?'<div class="jump-record">'+icon('flag',16)+'<span>记入「'+listName()+'」错题本</span></div>':''}<form id="goForm" class="jump-input">
 <input type="text" autocomplete="off" maxlength="3" inputmode="numeric" pattern="[0-9]{1,3}" required id="jumpNum" placeholder="输入 1–${jumpMax}" value="${p>=1&&p<=jumpMax?p:''}" aria-label="书上页码">
 <button class="btn primary">翻到这页 ${icon('arrow',16)}</button></form>
 <div id="jumpPreview"></div>
 ${quick('最近翻过',teacher.recent.slice(0,6))}
 <div id="chosenPages"></div>
 <section><h3>按练习跳转</h3><div class="ex-jump">${targets.flatMap(t=>t.filter(a=>a.s.startsWith('练习')).map(a=>`<button ${act('goto',a.items[0].page)}>${a.s}<small>P${a.items[0].page}</small></button>`)).join('')}</div></section>`,marking?'jump-pop jump-flag':'jump-pop');
 const input=$('#jumpNum');
 const indicatePage=()=>$$('.jump-links [data-act="goto"]',modal).forEach(b=>b.classList.toggle('now',input.value!==''&&+b.dataset.v===+input.value));
 const recount=()=>{
  const pages=pickedPages();
  $('#chosenPages').innerHTML=quick(marking?'记过错题的页码':'已选的题在这些页',pages);
  $('#jmpCount').textContent=marking?mistakes().length:chosen.length;
  indicatePage()
 };
 const preview=()=>{
  indicatePage();
  const n=+input.value,arr=qs.filter(q=>q.boxes.some(b=>b[0]===n));
  $('#jumpPreview').innerHTML=n<1||n>jumpMax||!Number.isInteger(n)?'<p class="hint">请填写书上印的页码，范围为 1–'+jumpMax+'。</p>':`<section><h3>第 ${n} 页 · ${units[unitOf(n)][2]}<small>${marking?'点题号记错题':'点题号可直接选入'}</small></h3>${[...new Set(arr.map(q=>q.section))].map(name=>`<div class="spot-group"><b>${esc(name)}</b><div class="jump-links">${arr.filter(q=>q.section===name).map(q=>`<button class="pg-key" data-quick="${q.id}" title="${esc(q.title)}" aria-pressed="${marking?isWrong(q.id):selected(q.id)}">${q.num}</button>`).join('')}</div></div>`).join('')||'<span class="hint">本页暂无预设题目，可在原页框选。</span>'}</section>`;
  $$('[data-quick]').forEach(btn=>btn.onclick=()=>{
   const q=byId.get(btn.dataset.quick);
   if(marking){
    setWrong(q);seenPage(n);
    btn.setAttribute('aria-pressed',isWrong(q.id));recount();return
   }
   if(selected(q.id))chosen.splice(chosen.indexOf(q),1);else chosen.push(q);
   seenPage(n);refresh(true);btn.setAttribute('aria-pressed',selected(q.id));
   recount();btn.blur()
  });
 };
 $('#goForm').onsubmit=e=>{e.preventDefault();jumpValue(input.value)};
 $('.modal-content').insertAdjacentHTML('beforeend','<div class="jump-foot"><button class="btn primary" data-act="close">完成 · '+(marking?'已记':'已选')+' <span id="jmpCount">'+(marking?mistakes().length:chosen.length)+'</span> 题</button></div>');
 input.oninput=preview;preview();recount();input.focus();input.select()
}
function pageRef(value){
 const clean=value.normalize('NFKC').trim().replace(/\s+/g,'');
 const m=clean.match(/^(?:[pP]|第)?(\d{1,3})(?:页|[.。:：#\-])(?:第)?(例题?|做一做|做|练习)?(\d{1,2})题?$/);
 if(m)return q=>q.boxes.some(b=>b[0]===+m[1])&&+q.num===+m[3]&&(!m[2]||(m[2].startsWith('例')?isExample(q):m[2].startsWith('做')?q.section==='做一做':q.section.startsWith('练习')));
 const s=clean.match(/^练习([一二三四五六七八九十]+|\d{1,2})(?:第|[.。:：#\-])(\d{1,2})题?$/)||clean.match(/^练习([一二三四五六七八九十]+)(\d{1,2})题?$/);
 const names=['','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九'];
 if(s)return q=>q.section==='练习'+(names[+s[1]]||s[1])&&+q.num===+s[2];
 const bare=clean.match(/^练习(\d{1,2})$/);
 if(bare)return q=>q.section==='练习'+names[+bare[1]];
 return null;
}
function teacherShortcuts(){
 const n=bookGroup().items.length;
 return `<div class="fast-track"><button data-act="jumpPage">${icon('jumpPage',17)}页码选题</button>${teacher.lastPage?'<button class="last-page" '+act('goto',teacher.lastPage)+'>续看 P'+teacher.lastPage+'</button>':''}<i></i><button data-act="wrongs">${icon('flag',16)}错题本<b data-err-count>${n||''}</b></button><i></i><button data-act="reviewTopic">${icon('layers',17)}按考点配题</button></div>`;
}
// 两端都从老师自己的教材载入题图。选题码仅包含题号、顺序和手动框选坐标。
function portableCode(list){
 return currentBook.code+' '+list.map(q=>q.crop?
  [q.page,...q.crop.map(v=>Math.round(v*100000))].join('.'):
  (qs.indexOf(q)+1).toString(36).padStart(2,'0')).join('-')
}
function readPortable(str){
 const text=str.normalize('NFKC').trim().replace(/\s/g,'');
 const body=text.slice(currentBook.code.length);
 if(!text.startsWith(currentBook.code)||!/^([\da-z.-]+)$/i.test(body)||text.length>18000)return [];
 const chunks=body.split('-');
 if(!chunks.length||chunks.length>500)return [];
 const arr=[],ids=new Set();
 for(const part of chunks){
  let q;
  if(/^[a-z\d]{2}$/i.test(part))q=qs[parseInt(part,36)-1];
  else if(/^\d{1,3}(?:\.\d{1,6}){4}$/.test(part)){
   const [p,...parts]=part.split('.').map(Number),[x,y,w,h]=parts.map(v=>v/100000);
   if(p<1||p>jumpMax||x+w>1.00002||y+h>1.00002||w<.02499||h<.00999)return [];
   q={id:'c'+uid(),page:p,crop:[x,y,w,h],u:unitOf(p),w:521.575*w,h:737*h,boxes:[[p,x*100,y*100,(x+w)*100,(y+h)*100]],title:'教材第 '+p+' 页框选题',type:'框选题',section:'手动框选'}
  }
  if(!q||ids.has(q.id))return [];
  arr.push(q);ids.add(q.id);
 }
 return arr
}
function transferSelection(list=chosen){
 if(!list.length)return;
 const code=portableCode(list);
 popup('手机选题，电脑打印',`<p class="confirm">复制这 ${list.length} 道题的选题码，传到另一台设备。在那边打开拾题，点「我的试卷 → 接收选题」粘贴即可。</p>
 <textarea id="outgoing" class="code-box" readonly aria-label="选题码">${esc(code)}</textarea><p class="hint" id="transferHint">按现有顺序传题，不含教材链接、错题本或学生信息。接收后可重新排版。</p>
 <div class="dialog-actions"><button class="btn" data-act="close">关闭</button><button id="copyCode" class="btn primary">${icon('copy',16)}复制选题码</button></div>`);
 $('#copyCode').onclick=async()=>{
  const field=$('#outgoing');field.select();let copied=false;
  try{await navigator.clipboard.writeText(code);copied=true}catch{try{copied=document.execCommand('copy')}catch{}}
  if(!$('#copyCode'))return;
  if(copied)$('#copyCode').textContent='已复制';
  else $('#transferHint').textContent='已选中，请长按或用系统快捷键复制。'
 }
}
function receiveSelection(received=''){
 popup('接收选题',`<p class="confirm">在原设备的试题篮点「传题」，将选题码粘贴到这里。</p><textarea id="incoming" class="code-box" aria-label="粘贴选题码" placeholder="${currentBook.code} …" maxlength="18000"></textarea><div id="incomingHint" class="hint"></div>
 <div class="dialog-actions"><button class="btn" id="mergeCode" disabled>追加到题篮</button><button class="btn primary" id="useCode" disabled>预览打印</button></div>`);
 const field=$('#incoming');let list=[];
 field.oninput=()=>{
  list=readPortable(field.value);
  const count=list.filter(q=>!selected(q.id)).length;
  $('#incomingHint').textContent=list.length?`共 ${list.length} 道，首题为${list[0].title}。${count<list.length?'追加时会跳过重复题。':''}`:field.value?'没读到完整选题码，请从“'+currentBook.code+'”开始复制。':'';
  $('#useCode').disabled=!list.length;$('#mergeCode').disabled=!count;
  if(!list.length)otherBookCode(field.value)
 };
 if(received){field.value=received;field.oninput()}
 field.focus();$('#mergeCode').onclick=()=>{chosen.push(...list.filter(q=>!selected(q.id)));goHome();drawBasket(true);toast('题目已追加到试题篮')};
 $('#useCode').onclick=()=>{modal.close();loadForEdit(list,{...base,spaces:{}})};
}
// 离开旧草稿时先保存副本，避免覆盖老师刚才挑的题或已经保存的原卷。
let editorFrom='home';
function loadForEdit(list,options,from='home'){
 if(!list.length)return;
 const same=t=>JSON.stringify(t.items)===JSON.stringify(packed())&&JSON.stringify(t.prefs)===JSON.stringify(prefs);
 const old=chosen.length&&!papers.some(same)&&!same({items:list.map(q=>q.crop?q:q.id),prefs:options});
 if(old){
  papers.unshift({id:uid(),items:packed(),prefs:JSON.parse(JSON.stringify(prefs)),at:'切换前自动保存 · '+new Date().toLocaleString('zh-CN')});
  if(!persist()){papers.shift();return}
 }
 chosen.splice(0,chosen.length,...list);prefs={...base,...options,orderPin:true,spaces:{...options.spaces}};editing=null;
 editorFrom=from;persist();renderEditor();if(old)toast('原来的选题已存入「我的试卷」')
}
function printSelected(){
 if(!chosen.length)return;
 closePanel();if(prepareSelection())drawBasket();
 outputPapers([{list:[...chosen],options:prefs}],'print')
}
function printSaved(id){
 const rec=[...papers,...teacher.outbox].find(p=>p.id===id);if(!rec)return;
 const list=rec.items.map(k=>typeof k==='string'?byId.get(k):k).filter(Boolean);
 if(list.length!==rec.items.length){toast('这份试卷有题目无法读取，请打开检查');return}
 outputPapers([{list,options:rec.prefs}],'print')
}
function markUsed(sets,output){
 const ids=sets.flatMap(p=>p.list).filter(q=>!q.crop).map(q=>q.id);
 teacher.printed=[...new Set([...ids,...teacher.printed])].slice(0,qs.length);
 // 记录送去预览打印或已生成 PDF 的版本。系统不会告诉网页是否真的印出。
 const at=new Date().toLocaleString('zh-CN',{dateStyle:'medium',timeStyle:'short'});
 for(const {list,options} of [...sets].reverse()){
  const items=list.map(q=>q.crop?q:q.id),prefs=JSON.parse(JSON.stringify(options));
  const key=JSON.stringify([items,prefs]);
  const before=teacher.outbox.find(p=>JSON.stringify([p.items,p.prefs])===key);
  teacher.outbox=[{id:before?.id||uid(),at,items,prefs,format:output==='pdf'?'PDF':'打印预览'},...teacher.outbox.filter(p=>p!==before)].slice(0,12)
 }
 rememberTeacher();
}
function clearDeck(){
 document.body.classList.remove('printing-set');
 $('#printDeck')?.remove();
}
// 无论从哪个入口出卷，都复用同一个 A4 排版器。打印准备失败时绝不输出缺图的页面。
let preparingPaper=false;
async function outputPapers(sets,output='print',confirmed=false){
 if(preparingPaper||!sets.length||sets.some(p=>!p.list.length))return;
 sets=sets.map(({list,options})=>({list:[...list],options:{...options,spaces:{...options.spaces}}}));
 const list=sets.flatMap(p=>p.list),note=printNotes(list);
 if(!confirmed&&note){
  const check=()=>{
   ask('打印前核对一下',note+'。确认后继续生成学生卷。','继续',()=>outputPapers(sets,output,true));
   if(list.some(q=>q.appendix)){
    $('#yesBtn')._resume=check;
    $('.confirm',modal).insertAdjacentHTML('afterend',appendixButton(list))
   }
  };
  check();return
 }
 if(modal.open)modal.close();
 preparingPaper=true;clearDeck();
 const deck=document.createElement('div');deck.id='printDeck';deck.setAttribute('aria-hidden','true');
 document.body.appendChild(deck);
 const title=sets.length>1?commonTitle+'（A、B）':sets[0].options.title?.trim()||commonTitle;
 const source=new Map(list.map(q=>[q.id,q]));
 const operations=sets.flatMap(({list,options})=>{
  const pages=paginate(list,options);
  return pages.map((_,i)=>layout(pages,i,options))
 });
 deck.innerHTML=operations.map(ops=>`<div class="sheet-outer"><section class="sheet">${ops.map(onPaper).join('')}</section></div>`).join('');
 let stamp=setTimeout(()=>{if(deck.isConnected&&!modal.open)popup('准备学生卷',`<p class="confirm">正在读取 ${list.length} 道题，准备 ${operations.length} 页 A4…</p>`,'busy')},350);
 try{
  await Promise.all($$('[data-print]',deck).map(async img=>{img.src=await printBitmap(source.get(img.dataset.print),img.dataset.art);await img.decode();if(!img.naturalWidth)throw Error('题图不完整')}));
  await document.fonts.ready;clearTimeout(stamp);if(modal.open)modal.close();
  if(output==='pdf'){
   await makeDownload(title,operations,deck);clearDeck();markUsed(sets,output);
  }else{
   document.body.classList.add('printing-set');
   const old=document.title;document.title=title;
   try{window.print();markUsed(sets,output)}finally{document.title=old}
  }
 }catch(e){
  clearTimeout(stamp);clearDeck();if(modal.open)modal.close();
  ask('学生卷还没准备好','有题图加载失败，已保留本次选题。请检查网络后重试。','重新加载',()=>outputPapers(sets,output,true))
 }finally{preparingPaper=false}
}
function recentPapers(){
 if(!teacher.outbox.length)return '';
 const row=p=>{
  const first=p.items.slice(0,3).map(v=>typeof v==='string'?byId.get(v):v).filter(Boolean);
  const names=first.map(q=>'P'+q.page+'·'+compactPage(q)).join('、')+(p.items.length>3?'…':'');
  return `<article class="recent-card" data-last="${p.id}"><div class="saved-icon">${icon('file',26)}</div><div><h3>${esc(p.prefs.title||commonTitle)}</h3><p>${p.items.length} 道题 · ${p.prefs.copies>1?'一纸 '+p.prefs.copies+' 份 · ':''}${p.format} · ${esc(p.at)}</p><small>${esc(names)}</small></div>
  <div class="saved-btns"><button class="btn recent-mark" ${act('record',p.id)}>${icon('flag',14)}记错题</button><button class="btn" ${act('printSaved',p.id)}>再打印</button><button class="btn" ${act('restore',p.id)}>打开试卷</button>${small('forget',p.id,'trash','移除出卷记录')}</div></article>`
 };
 const count=teacher.outbox.length;
 return `<div class="history panel"><div class="history-head"><h2>最近出卷</h2><small>保留最近 12 份，可按卷面题号记错题</small></div>
 ${teacher.outbox.slice(0,2).map(row).join('')}
 ${count>2?`<details id="older"><summary>更多记录（${count-2}）</summary>${teacher.outbox.slice(2).map(row).join('')}</details>`:''}</div><h2 class="samples-title">已保存的试卷</h2>`
}
function forgetRecord(id){
 const before=teacher.outbox;
 const wasOpen=$('#older')?.open;
 const scroll=scrollY;
 const redraw=()=>{library();if($('#older'))$('#older').open=wasOpen;window.scrollTo(0,scroll)};
 teacher.outbox=before.filter(p=>p.id!==id);rememberTeacher();redraw();
 toast('已移除这条出卷记录',()=>{teacher.outbox=before;rememberTeacher();redraw()})
}
/* 电脑上可把相邻两页摊开。跨页题在两边都能点，进题篮或错题本只算一道。 */
const wideBook=window.matchMedia('(min-width: 1020px)');
let pairView=false;
function useSpread(){return mode==='book'&&pairView&&wideBook.matches&&!cropMode}
function spreadNumbers(){return page===maxPage?[page]:[page,page+1]}
function turnBook(delta){
 if(useSpread()&&delta===1&&page+1>=maxPage)return;
 goto(clamp(page+(useSpread()?2:1)*delta,-4,maxPage))
}
function spreadView(btns,select){
 const faces=spreadNumbers();
 const entries=faces.map(n=>{
  const items=pageItems(n);
  return `<section class="folio"><div class="folio-head">
   <button class="single-zoom" ${act('singlePage',n)} title="单页放大，支持手动框选">${icon('zoom',15)}${n<1||n>currentBook.last?pName(n):'P'+n}</button>
   ${pageStrip(items,true)}</div>
   <div class="folio-page" data-leaf="${n}"><img draggable="false" alt="数学教材${pName(n)}">${hotspots(items,n)}</div>
   </section>`
 }).join('');
 stage.innerHTML=`<div class="tools orig-tools">${btns}
 <div class="tools-r"><button class="btn crop-btn" data-act="showToc">${icon('toc',15)}目录</button>
 <button class="btn crop-btn flip-layout" data-act="spread" aria-pressed="true">${icon('book',16)}单页看书</button>
 <button class="flag-mode" ${act('flagMode')} aria-pressed="${flagMode}">${icon('flag',15)}${flagMode?'结束记录':'记错题'}</button>${select}</div></div>
 <section class="panel bookview spread-view"><div class="reader-sticky"><div class="reader-bar">
 <div class="reader-nav">${small('prev','','left','前两页','',page<=-4)}
 <form id="pageform"><input id="pageNum" aria-label="输入左页页码" maxlength="3" inputmode="numeric" value="${page>0&&page<=jumpMax?page:pName(page)}"><span> / ${jumpMax}</span></form>
 ${small('next','','right','后两页','',page+1>=maxPage)}</div><div class="reader-note"></div>
 <div class="reader-tools"><button class="jump-btn" data-act="jumpPage">${icon('grid',15)}跳页选题</button></div></div></div>
 <div class="folio-pair">${entries}</div></section>`;
 $$('[data-leaf]').forEach(el=>setPic($('img',el),{file:'p'+(+el.dataset.leaf+4)}));
 $('#pageform').onsubmit=e=>{e.preventDefault();jumpValue($('#pageNum').value)};
 $('#pageNum').onfocus=e=>e.target.select()
}

;
'use strict';
// 复习组卷只取已经校对的教材题图。换题、推荐和错题重练都使用真实题号。
const plan={src:'topic',set:0,topics:[],seeds:null,size:5,level:'middle',policy:'plus',skip:false,tools:false,gap:16,tab:0,sets:[],dirty:true,stamp:'',kept:[],rev:0};
const arrangement={base:'打基础',middle:'练变式',high:'综合提高',dual:'分层两份'};
const levelTarget={base:[1,1,1,2,1,1,2],middle:[1,2,2,2,2,1,2],high:[2,2,3,2,3]};
const groupByTopic=()=>[...new Set(qs.map(q=>meta(q).topic))];
const distinct=list=>[...new Map(list.filter(Boolean).map(q=>[q.id,q])).values()];
const canSuggest=(q,tools=false)=>!q.crop&&(meta(q).use==='独立'||(tools&&meta(q).use==='工具'));
function hasSameFocus(a,b){
 return meta(a).topic===meta(b).topic||!!lessons.links[a.id]?.includes(b.id)
}
function relatedPool(q,tools=false){
 if(q.crop)return [];
 const curated=(lessons.links[q.id]||[]).map(k=>byId.get(k));
 const pool=qs.filter(a=>a.id!==q.id&&meta(a).topic===meta(q).topic);
 const same=pool.filter(t=>meta(t).skill===meta(q).skill);
 // 明确指定了过渡练习的题，只在过渡练习和相同技能里取题。其余按技能、考点顺序补充。
 return distinct([...curated,...same,...(curated.length?[]:pool)]).filter(t=>canSuggest(t,tools));
}
function planSource(){
 if(plan.src==='basket')return plan.basketSource||[...chosen];
 if(plan.src==='single')return (plan.seeds||[]).map(id=>byId.get(id)).filter(Boolean);
 if(plan.src==='wrong'){
  const q=mistakes();return plan.seeds?q.filter(t=>plan.seeds.includes(t.id)):q
 }
 return []
}
function selectedTopic(){
 return plan.set>=0?lessons.sets[plan.set][0]:plan.topics.join('、')
}
function headline(){
 return plan.src==='topic'?selectedTopic():plan.src==='wrong'?'错题重练':plan.src==='single'?'同类练习':'选题加练'
}
function setTitle(i){
 return commonTitle+(plan.level==='dual'&&!plan.collapsed?'（'+(i?'B':'A')+'）':'')
}
function fromTopics(){
 if(plan.set>=0)return lessons.sets[plan.set][2].map(id=>byId.get(id));
 return qs.filter(q=>plan.topics.includes(meta(q).topic))
}
function getPool(src){
 const used=plan.skip?historyIds():new Set();
 let groups=[];
 if(plan.src==='topic'){
  const target=fromTopics();
  groups=plan.set===-1?plan.topics.map(t=>target.filter(q=>meta(q).topic===t)):[target];
 }else groups=src.map(q=>relatedPool(q,plan.tools));
 const allSeeds=new Set(src.map(q=>q.id));
 return groups.map(list=>list.filter(q=>canSuggest(q,plan.tools)&&!used.has(q.id)&&!allSeeds.has(q.id)))
}
function planOptions(i){
 return {...base,title:setTitle(i),spaces:{},gap:plan.gap}
}
function ordered(list){
 const early=q=>q.id==='q42_1'?-2:q.id==='q19_5'?-1:q.id==='q110_1'?1:0;
 return list.slice().sort((a,b)=>meta(a).level-meta(b).level||early(a)-early(b))
}
function shuffleRank(id,spin){
 let n=spin*73+317;for(const c of id)n=Math.imul(n,31)+c.charCodeAt(0)|0;
 return ((Math.imul(n,2654435761)>>>0)/4294967296)
}
// 先保留指定题，再轮流从对应的考点、技能中选。题少就说明缺额，不跨到无关章节凑数。
function fillPlan(i,groups,fixed,other=[],old=[]){
 const level=plan.level==='dual'?(i?'middle':'base'):plan.level;
 const want=levelTarget[level],options=planOptions(i);
 const rows=[...fixed],added=[],blocked=new Set(rows.map(q=>q.id));
 const limit=plan.size===0?30:plan.size;
 const targets=groups.filter(g=>g.length),primaries=planSource().filter((_,i)=>groups[i].length);
 const used=historyIds();
 const leftOut=q=>level==='base'&&meta(q).level===3;
 const chooseOne=()=>{
  const all=distinct(targets.flat());
  const target=want[rows.length%want.length];
  const slot=added.length%targets.length,primary=targets[slot]||[];
  const rank=q=>{
   const m=meta(q),same=primary.indexOf(q),pos=same>=0?same:all.indexOf(q);
   const prior=rows.filter(t=>meta(t).skill===m.skill).length;
   const delta=Math.abs(target-m.level);
   // 两份保留共同原题，尽量让其他题有差别。基础卷避开探究型难题。
   const missed=m.level===3&&level==='middle'?15:0;
   const early=level==='base'&&m.level>1?7:0;
   const overTopic=plan.src==='topic'&&plan.set===lessons.sets.length-1?rows.filter(it=>it.u===q.u).length*11:0;
   const preferred=plan.src!=='topic'&&pos<3&&level==='base'?5:0;
   const narrow=plan.src!=='topic'&&same>=0&&meta(primaries[slot]).skill===m.skill?2.5:0;
   return (same<0?60:0)+delta*9+missed+early+overTopic-preferred-narrow+(other.includes(q)?12:0)+(old.includes(q)?10:0)+
    (used.has(q.id)?2:0)+prior*1.35+pos/(all.length||1)*3+
    (plan.rev?shuffleRank(q.id,plan.rev)*7:0)
  };
  return all.filter(q=>!blocked.has(q.id)&&!leftOut(q)).sort((a,b)=>rank(a)-rank(b));
 };
 const exact=plan.src!=='topic'&&plan.policy==='exact';
 if(!exact&&targets.length){
  while(rows.length<limit){
   const candidates=chooseOne();
   const q=candidates.find(q=>plan.size!==0||paginate(ordered(rows.concat(q)),options).length<=1);
   if(!q)break;
   rows.push(q);added.push(q);blocked.add(q.id);
  }
 }
 // 小份复习单优先用同一组里较短的题完成一页，保留老师点名的每道题和作答空间。
 if(!exact&&plan.size>0&&rows.length<=8&&rows.length>fixed.length&&paginate(ordered(rows),options).length>1){
  let replacement=null,score=Infinity;
  const trialList=added.map(q=>distinct(targets.filter(t=>t.includes(q)).flat())
   .filter(alt=>!blocked.has(alt.id)&&!leftOut(alt)&&meta(alt).level<=Math.max(2,meta(q).level))
   .slice(0,18));
  const cost=(q,alt)=>5*Math.abs(meta(alt).level-meta(q).level)+(meta(alt).topic===meta(q).topic?0:2)+(other.includes(alt)?2:0)+(used.has(alt.id)?1:0);
  for(const q of added){
   const choices=trialList[added.indexOf(q)];
   for(const alt of choices){
    const trial=ordered(rows.map(t=>t===q?alt:t));
    if(paginate(trial,options).length!==1)continue;
    const delta=cost(q,alt);
    if(delta<score){replacement=trial;score=delta}
   }
  }
  if(!replacement&&rows.length<=6){
   for(let j=1;j<added.length;j++)for(let k=0;k<j;k++){
    const q=added[j],r=added[k];
    for(const alt of trialList[j])for(const second of trialList[k]){
     if(alt===second||meta(alt).level+meta(second).level<meta(q).level+meta(r).level-1)continue;
     const delta=cost(q,alt)+cost(r,second);if(delta>=score)continue;
     const trial=ordered(rows.map(t=>t===q?alt:t===r?second:t));
     if(paginate(trial,options).length===1){replacement=trial;score=delta}
    }
   }
  }
  if(replacement)rows.splice(0,rows.length,...replacement)
 }
 // 若常规题较少，B 卷最多换入一道同范围的综合题，避免老师打印两张一样的卷子。
 if(!exact&&i&&other.length===rows.length&&rows.every(q=>other.includes(q))){
  const alts=distinct(targets.flat()).filter(q=>!rows.includes(q));
  for(let k=rows.length-1;k>=0;k--){
   const here=rows[k];if(fixed.includes(here))continue;
   const trial=alts.find(alt=>targets.some(t=>t.includes(here)&&t.includes(alt))&&(plan.size||paginate(ordered(rows.map(t=>t===here?alt:t)),options).length===1));
   if(trial){rows[k]=trial;break}
  }
 }
 // 自动配出的新卷先排匀再交老师确认，手点的原题重做保留原题序。
 const list=exact?rows:ordered(rows);
 const balanced=exact?null:balanceProposal(list,options);
 return {list:balanced?.list||list,options}
}
const meanDifficulty=list=>list.reduce((sum,q)=>sum+meta(q).level,0)/(list.length||1);
function currentStamp(){return JSON.stringify([plan.src,planSource().map(q=>q.id),bookGroup().id,plan.topics,plan.set,plan.size,plan.level,plan.policy,plan.skip,plan.tools,plan.gap,plan.rev])}
function rebuildPlan(force=false){
 const src=planSource(),isTopics=plan.src==='topic';
 const stamp=currentStamp();
 if(!force&&plan.stamp===stamp&&plan.sets.length)return;
 plan.collapsed=plan.advancedOnly=false;
 const fixed=isTopics||plan.policy==='new'?[]:src;
 const groups=getPool(src);
 let common=[];
 if(plan.level==='dual'&&!fixed.length){
  const eligible=distinct(groups.flat()).filter(q=>meta(q).level<=2);
  const first=eligible.find(q=>meta(q).level===1)||eligible[0];
  if(first&&eligible.length>=3&&plan.size!==1&&(!isTopics||plan.set!==lessons.sets.length-1))common=[first]
 }
 const old=plan.sets;
 const a=fillPlan(0,groups,[...fixed,...common],[],plan.rev?old[0]?.list:[]);
 plan.sets=[a];
 if(plan.level==='dual'){
  const b=fillPlan(1,groups,[...fixed,...common],a.list,plan.rev?old[1]?.list:[]);
  // 同类题较少或恰好一页时，排版取舍可能改变两份的难度次序。
  if(meanDifficulty(a.list)>meanDifficulty(b.list)&&b.list.every(q=>fixed.includes(q)||meta(q).level<3)){
   [a.list,b.list]=[b.list,a.list]
  }
  if(!a.list.length||!b.list.length||a.list.length===b.list.length&&a.list.every(q=>b.list.includes(q))){
   plan.collapsed=true;
   if(!a.list.length&&b.list.length){plan.advancedOnly=true;a.list=b.list}
   a.options.title=commonTitle
  }else plan.sets.push(b)
 }
 plan.tab=Math.min(plan.tab,plan.sets.length-1);plan.stamp=stamp;
}
function roomForPractice(){
 if(plan.src==='topic'||plan.policy!=='plus'||!plan.size)return;
 const count=planSource().length;
 if(count>=plan.size)plan.size=Math.min(qs.length,count+Math.min(5,count))
}
function planMode(next){
 plan.src=next;plan.seeds=null;plan.tab=0;plan.rev=0;plan.basketSource=null;
 if(next!=='basket'&&plan.level==='dual')plan.level='middle';
 if(next!==plan.lastMode){plan.size=5;plan.lastMode=next}
 plan.policy=next==='wrong'?'exact':'plus';
 if(next==='basket'){plan.level='dual';roomForPractice()}
 plan.stamp=''
}
function openReview(source,ids=null){
 if(modal.open)modal.close();
 if(screen==='home')scrollYBefore=window.scrollY;
 if(source){planMode(source);plan.seeds=ids}
 if(!source&&plan.src==='single'&&!plan.seeds?.length)planMode('topic');
 if(screen==='home'&&plan.src==='basket'&&plan.basketSource)planMode('basket');
 if(plan.src==='basket'&&!chosen.length)planMode('topic');
 closePanel();view('review');
 renderReview();window.scrollTo(0,0)
}
function markContent(g,original){
 const picked=new Set(original.map(q=>q.id));
 const group=mistakes(g);
 return `<div class="seed-list">${group.map(q=>`<div class="seed-row">
  <button class="seed-main" data-sel="${q.id}" aria-pressed="${picked.has(q.id)}"><span class="cb ${picked.has(q.id)?'checked':''}">${picked.has(q.id)?icon('check',13):''}</span>
  <span><b>${esc(q.title)}</b><small>${esc(label(q))} · ${esc(meta(q).topic)}</small></span></button>
  <button class="seed-look" data-look="${q.id}" aria-label="放大查看${esc(q.title)}">${icon('zoom',17)}</button>
  <button data-master="${q.id}" class="text-btn">已掌握</button></div>`).join('')}</div>`;
}
function chooseMistakes(){
 let picked=planSource(),last=null;
 function render(){
  const g=bookGroup(),all=mistakes();
  popup('选要重练的错题',`${groupMenu()}<div class="tools-line"><button class="text-btn" data-all>${picked.length===all.length&&all.length?'全不选':'全选'}</button><span>共 ${all.length} 道</span><button data-rename class="text-btn">管理错题本</button></div>
  ${last?'<div class="undo-line">已从错题本移除 <button data-back>撤销</button></div>':''}
  ${all.length?markContent(g,picked):'<div class="small-empty">这本还没有错题。在教材中点小旗即可记录。</div>'}
  <div class="dialog-actions stay"><button data-finish class="btn primary" ${all.length&&!picked.length?'disabled':''}>${all.length?'重练这 '+picked.length+' 题':'完成'}</button></div>`,'mistake-picker');
  const again=()=>{last=null;plan.seeds=null;picked=mistakes();renderReview();render()};
  wireGroup(again);
  $('[data-rename]').onclick=()=>manageGroups(again);
  $('[data-all]').onclick=()=>{picked=picked.length===all.length?[]:all;render()};
  $$('[data-sel]').forEach(btn=>btn.onclick=()=>{
   const id=btn.dataset.sel;const q=byId.get(id);
   picked=picked.includes(q)?picked.filter(t=>t!==q):[...picked,q];
   const on=picked.includes(q);btn.setAttribute('aria-pressed',on);$('.cb',btn).classList.toggle('checked',on);$('.cb',btn).innerHTML=on?icon('check',13):'';
   $('[data-finish]').disabled=!picked.length;$('[data-finish]').textContent='重练这 '+picked.length+' 题';
   $('[data-all]').textContent=picked.length===all.length?'全不选':'全选'
  });
  $$('[data-look]').forEach(btn=>btn.onclick=()=>{
   const q=byId.get(btn.dataset.look);
   popup(label(q),`<div class="large-img"><img alt="${esc(q.title)}"></div><div class="dialog-actions"><button class="btn" id="backToNotes">返回错题</button></div>`,'viewer');
   setPic($('.large-img img'),q);$('#backToNotes').onclick=render
  });
  $$('[data-master]').forEach(btn=>btn.onclick=()=>{
   const id=btn.dataset.master;last={items:g.items,picked};
   g.items=g.items.filter(k=>k!==id);picked=picked.filter(q=>q.id!==id);
   if(!picked.length)picked=mistakes();plan.seeds=picked.map(q=>q.id);
   rememberTeacher();renderReview();render()
  });
  if(last)$('[data-back]').onclick=()=>{g.items=last.items;picked=last.picked;last=null;plan.seeds=picked.map(q=>q.id);rememberTeacher();renderReview();render()};
  $('[data-finish]').onclick=()=>{
   plan.seeds=picked.length===all.length?null:picked.map(q=>q.id);
   modal.close();renderReview()
  }
 }
 render()
}
function pickTopics(){
 let selectedTopics=plan.set===-1?[...plan.topics]:[];
 const grouped=new Map();
 for(const q of qs){
  const topic=meta(q).topic;
  if(!grouped.has(topic))grouped.set(topic,q.u)
 }
 popup('选择复习考点',`<p class="hint">可跨单元多选，组卷时会轮流从所选考点取题。</p>
 <div class="topic-groups">${units.map(([,n,title],u)=>{
  const names=[...grouped].filter(([,k])=>k===u).map(([n])=>n);
  if(!names.length)return '';
  return `<section><h3>${title}</h3><div>${names.map(name=>{
   const count=qs.filter(q=>meta(q).topic===name&&canSuggest(q,plan.tools)).length;
   return `<button data-topic="${esc(name)}" aria-pressed="${selectedTopics.includes(name)}" ${!count?'disabled':''}>${esc(name)} <small>${count}</small></button>`
  }).join('')}</div></section>`
 }).join('')}</div>
 <div class="dialog-actions stay"><button class="text-btn" id="clearTopics">重选</button><button class="btn primary" id="useTopics">确定</button></div>`,'topic-picker');
 const update=()=>{$('#useTopics').disabled=!selectedTopics.length;$('#useTopics').textContent=selectedTopics.length?'选好 '+selectedTopics.length+' 个考点':'请先选考点'};
 $('#clearTopics').onclick=()=>{selectedTopics=[];$$('[data-topic]').forEach(b=>b.setAttribute('aria-pressed','false'));update()};
 $$('[data-topic]').forEach(b=>b.onclick=()=>{
  const n=b.dataset.topic;selectedTopics=selectedTopics.includes(n)?selectedTopics.filter(v=>v!==n):[...selectedTopics,n];
  b.setAttribute('aria-pressed',selectedTopics.includes(n));update()
 });
 $('#useTopics').onclick=()=>{if(!selectedTopics.length)return;plan.set=-1;plan.rev=0;plan.topics=selectedTopics;modal.close();renderReview()};
 update();
}
function reviewControls(src,n,pages){
 const wrong=plan.src==='wrong',fromTopic=plan.src==='topic',single=plan.src==='single',none=!src.length&&!fromTopic;
 const exact=!fromTopic&&plan.policy==='exact';
 const segment=(prop,items)=>`<div class="segmented">${Object.entries(items).map(([key,text])=>`<button data-plan="${prop}" data-choice="${key}" aria-pressed="${plan[prop]===key}">${text}</button>`).join('')}</div>`;
 const pickedTopics=plan.set<0?plan.topics.map(esc).join('、'):'全部考点';
 const reveal=!!plan.showAll;
 const topicPick=`<div class="fast-topics${reveal?' expanded':''}">${lessons.sets.map(([name,hint],i)=>`<button data-pack="${i}" aria-pressed="${plan.set===i}" class="${i>=4&&i!==(plan.set>=4?plan.set:lessons.sets.length-1)?'uncommon':''}">${esc(name)}</button>`).join('')}<button data-review="more" aria-expanded="${reveal}">${reveal?'收起':'更多专题'} ${icon('down',12)}</button></div>
 <button class="all-topics" data-review="topics" title="${pickedTopics}">${icon('grid',16)}<span ${plan.set<0?'data-picked':''}>${pickedTopics}</span>${icon('right',14)}</button>`;
 const sourceInfo=wrong?`<div class="source-ops"><button data-review="group">${icon('folder',17)}<b>${listName()}</b>${icon('down',13)}</button>
 <button data-review="seeds">${src.length} / ${mistakes().length} 题 · 选择${icon('right',13)}</button></div>`:
 single&&src[0]?`<div class="single-source">${icon('flag',15)}${esc(label(src[0]))} · ${esc(src[0].title)}</div>`:
 `<button class="all-topics" data-review="back">${icon('basket',16)}<span>从试题篮取 ${src.length} 题</span>去选题 ${icon('right',14)}</button>`;
 return `<aside class="panel review-controls">
 <div class="choose-source"><div class="source-switch">${[['topic','按考点'],['wrong','错题本'],['basket','已选题']].map(([id,label])=>`<button data-source-pick="${id}" aria-pressed="${plan.src===id}">${label}${id==='wrong'&&mistakes().length?'<small>'+mistakes().length+'</small>':''}</button>`).join('')}</div></div>
 <section class="source-selection">${fromTopic?topicPick:sourceInfo}
 ${!none&&!fromTopic?segment('policy',{exact:'原题重做',plus:'原题＋同类',new:'只练同类'}):''}</section>
 ${none?'':`<section class="plan-adjust">
 ${!exact?`<div class="cfg"><h3>练习目标</h3>
 <div class="goal-pick">${Object.entries(arrangement).map(([v,title])=>`<button data-plan="level" data-choice="${v}" aria-pressed="${plan.level===v}">${v==='dual'?icon('dual',15):''}${title}</button>`).join('')}</div>
 <p class="goal-detail">${({base:'优先一步题和基本算式，再练常规应用。',middle:'保留基础题，重点换情境、换问法。',high:'从常规应用过渡到多步推理。',dual:'A 卷多练基础，B 卷侧重变式。卷面只标 A、B。'})[plan.level]}</p></div>
 <div class="cfg"><h3>每份题量</h3>
 <div class="size-pick">${[0,5,10,20].map(n=>`<button data-length="${n}" aria-pressed="${plan.size===n}">${n?n+' 题':'1 页'}</button>`).join('')}<button data-review="custom" aria-pressed="${![0,5,10,20].includes(plan.size)}">${![0,5,10,20].includes(plan.size)?plan.size+' 题':'自定'}</button></div></div>
 `:''}
 <div class="rv-mobile-line"><button data-review="options" aria-expanded="${!!plan.more}">${icon('settings',15)}${plan.more?'收起设置':(plan.skip?'避开已用 · ':'')+(plan.tools?'含作图 · ':'')+paperModes.find(m=>m.gap===plan.gap).name+'留白'} ${icon('down',12)}</button>
 ${n?`<button data-review="see">查看 ${n} 题 · ${pages} 页 ${icon('down',13)}</button>`:''}</div>
 <div class="extra-settings${plan.more?' expanded':''}">
 ${!exact?`<div class="review-checks"><label title="已保存、打印或导出过的题不再自动推荐，指定原题仍保留"><input type="checkbox" id="skipUsed" ${plan.skip?'checked':''}>避开已用题</label><label><input type="checkbox" id="allowTools" ${plan.tools?'checked':''}>含作图工具题</label></div>`:''}
 <div class="cfg"><h3>纸张留白</h3><div class="segmented">${paperModes.map(m=>`<button data-room-mode="${m.gap}" aria-pressed="${plan.gap===m.gap}">${m.name}</button>`).join('')}</div></div>
 </div></section>`}
 </aside>`;
}
function proposalCard(q,i,origins){
 const m=meta(q),fixed=origins.has(q.id);
 const active=plan.sets[plan.tab];
 const canChange=!fixed&&plan.policy!=='exact'&&planAlternatives(i).length>0;
 return `<article class="plan-card panel" data-candidate="${q.id}">
 <div class="pc-meta"><b class="seq">${i+1}</b><b class="src-label">${esc(label(q))}</b>${fixed?'<span class="seed-label">原题</span>':''}${teacherTag(q)}
 <span class="spacer"></span>
 ${canChange?`<button class="swap-one" data-swap="${i}" title="换一道同考点的题">${icon('swap',15)}换题</button>`:''}
 <button class="square" data-plan-zoom="${q.id}" aria-label="放大查看第 ${i+1} 题">${icon('zoom',17)}</button>
 <button class="square" data-rm="${i}" aria-label="移除第 ${i+1} 题" ${active.list.length<=1?'disabled':''}>${icon('close',16)}</button></div>
 ${q.w>258?'<p class="mobile-title">'+esc(q.title)+'</p>':''}
 <button type="button" class="plan-img qbody" data-plan-zoom="${q.id}" aria-label="放大${esc(q.title)}"><img data-plan-pic="${q.id}" alt="${esc(q.title)}" style="width:${q.w*1.54}px;aspect-ratio:${q.w}/${q.h}"></button>
 <div class="pc-info">${q.crop?'<span>请核对框选范围</span>':`<details><summary>${icon('eye',15)}<span>${esc(m.topic)}</span><em>易错点</em>${icon('down',12)}</summary><p>${esc(m.hint)}</p></details>${wrongBtn(q)}`}</div></article>`;
}
function previewOnly(q){
 if(!q)return;preview=q;
 popup(esc(label(q)),`<div class="large-img"><img alt="${esc(q.title)}" style="width:${Math.min(innerWidth<670?Math.max(520,innerWidth-60):Math.min(880,innerWidth*.9-45),q.w*2.5)}px"></div>
 <div class="modal-actions">${small('picScale','-1','minus','缩小题图')}${small('picScale','1','plus','放大题图')}<span class="spacer"></span><button class="btn" data-act="close">返回</button></div>`,'viewer');
 setPic($('.large-img img'),q)
}
function emptyReview(sourceEmpty){
 let msg='没有符合条件的题',copy='试试取消「避开已用题」、勾选作图工具题，或调整复习范围。';
 let actions='<button class="btn" data-review="topics">选择考点</button>';
 if(plan.src==='wrong'&&sourceEmpty){
  msg='还没有记下错题';copy='翻到学生做错的那一页，点「记错题」后点题号。批过的试卷也能按卷面题号记录。';
  actions=`<button class="btn primary" data-review="markBook">${icon('book',16)}去课本记错题</button><button class="btn" data-act="library">从已存试卷记</button>`;
 }else if(plan.src==='basket'&&sourceEmpty){
  msg='先挑几道典型题';copy='从书上挑一道或几道题，回来搭配基础练习和变式练习。';actions='<button class="btn primary" data-review="back">去课本选题</button>';
 }else if(plan.src!=='topic'){
  msg='暂时没有更多同类题';copy='已排除原题、重复题及不适合独立作答的题。可改为原题重做，或扩大选题范围。';
  actions='<button class="btn" data-plan="policy" data-choice="exact">原题重做</button>'
 }
 return `<div class="review-empty panel"><img src="empty.svg" alt=""><h2>${msg}</h2><p>${copy}</p><div>${actions}</div></div>`;
}
function reviewSummary(src,active,pages){
 const exact=plan.policy==='exact'&&plan.src!=='topic';
 const repeated=plan.sets.length===2?plan.sets[0].list.filter(q=>plan.sets[1].list.includes(q)).length:0;
 const warnings=[];
 if(!exact&&plan.size&&active.list.length<plan.size)warnings.push('符合条件的只有 '+active.list.length+' 题，未跨范围补题');
 if(!exact&&(!plan.size&&pages>1||plan.size&&active.list.length>plan.size))warnings.push('优先保留所选原题，已超过设定题量');
 const msg=printNotes(active.list);if(msg)warnings.push(msg);
 if(plan.advancedOnly)warnings.push('这个范围只有综合题，暂时只配出一份，建议换个考点再分层');
 else if(plan.collapsed)warnings.push('符合条件的题只能配出一份，已合并。可增加题量或改选其他考点');
 if(plan.sets.length===2){
  if(meanDifficulty(plan.sets[0].list)>meanDifficulty(plan.sets[1].list))warnings.push('调整后 A 卷的难度可能偏高，请检查两卷');
  warnings.push(repeated===active.list.length&&repeated===plan.sets[1-plan.tab].list.length?'两卷相同，建议少选几道原题或增加目标题量':'两卷共有 '+repeated+' 道相同题');
 }
 return warnings.map(esc).join(' · ');
}
function activeSet(){return plan.sets[plan.tab]}
function planAlternatives(index){
 const set=activeSet(),q=set.list[index];
 if(!q||q.crop)return [];
 const group=distinct(getPool(planSource()).flat());
 const same=group.filter(t=>!set.list.includes(t)&&hasSameFocus(q,t));
 const can=same.filter(t=>!(plan.level==='base'||plan.level==='dual'&&!plan.tab)||meta(t).level<3);
 return can.filter(t=>{
  if(plan.size!==0||paginate(set.list,set.options).length>1)return true;
  const list=set.list.slice();list[index]=t;
  return paginate(list,set.options).length===1
 }).sort((a,b)=>Math.abs(meta(a).level-meta(q).level)-Math.abs(meta(b).level-meta(q).level))
}
function renderReview(force=false){
 if(screen!=='review')return;
 const cfgScroll=$('.review-controls')?.scrollTop||0;
 rebuildPlan(force);plan.noteGroup=bookGroup().id;
 // 同一组 A、B 卷各自试排。如果某一卷需要紧凑卷头，两份同用这一版式。
 if(plan.sets.length===2){
  const compact=plan.sets.some(({list,options})=>paginate(list,{...options,compactHead:false})[0]?.[0]?.head<=29);
  for(const s of plan.sets){
   if(compact)s.options.compactHead=true;
   else delete s.options.compactHead
  }
 }
 const src=planSource(),active=activeSet(),n=active.list.length,dual=plan.sets.length===2;
 const pages=paginate(active.list,active.options).length;
 const original=new Set(src.map(q=>q.id));
 const nOriginal=active.list.filter(q=>original.has(q.id)).length;
 const emptySeeds=!src.length&&plan.src!=='topic',warn=reviewSummary(src,active,pages);
 const ctx=emptySeeds?(plan.src==='wrong'?'从学生做错的题开始':'挑出你想让学生再练的题'):plan.src==='topic'?(plan.set>=0?lessons.sets[plan.set][1]:'按选择的知识点搭配练习'):nOriginal?`保留 ${nOriginal} 道原题${n>nOriginal?'，搭配 '+(n-nOriginal)+' 道相关题':''}`:'只练相关考点，不重复原题';
 const desc=n?`<span>${n} 道题</span><i></i><span>${pages} 页 A4</span>`:'';
 const change=plan.policy!=='exact'&&n&&(plan.src==='topic'||active.list.length>nOriginal);
 const fill=plan.src!=='topic'&&plan.policy==='exact'&&n>0&&pages===1&&getPool(src).some(arr=>arr.some(q=>paginate(ordered([...active.list,q]),active.options).length===1));
 const current=plan.tab?'B':'A';
 const available=plan.sets.every(a=>a.list.length);
 const tabs=dual?`<div class="variant-tabs">${plan.sets.map((r,i)=>`<button data-variant="${i}" aria-pressed="${plan.tab===i}">${i?'B 卷 · 练变式':'A 卷 · 打基础'}<small>${r.list.length} 题</small></button>`).join('')}</div>`:'';
 other.innerHTML=`<section class="review-layout">
 ${reviewControls(src,n,pages)}
 <div class="review-results">
 <div class="review-intro"><div><h1>${esc(headline())}</h1><p>${esc(ctx)}</p></div><img src="geometry.svg" alt=""></div>
 <div class="review-output panel">
 ${tabs}
 <div class="review-toolbar"><div class="rv-total" role="status">${desc}</div><button class="change-settings" data-review="change">改条件 ${icon('up',13)}</button>
 ${change?`<button class="reshuffle" data-review="shuffle">${icon('refresh',15)}${dual?'只换 '+current+' 卷':'换一组'}</button>`:''}
 ${fill?`<button class="reshuffle fill-sheet" data-review="fill">${icon('plus',15)}同类题凑一页</button>`:''}
 ${n?`<span class="spacer"></span><div class="rv-actions">
 <button class="btn" data-review="edit">${icon('eye',16)}预览排版</button>
 <button class="btn" data-review="pdf">${icon('download',16)}下载 PDF</button>
 <button class="btn primary" data-review="print">${icon('print',16)}${dual?'打印 '+current+' 卷':'直接打印'}</button></div>`:''}
 </div>
 ${dual?`<div class="dual-actions"><span>卷面只标 A、B</span><button data-review="pairPdf" ${available?'':'disabled'}>合并下载</button><button data-review="pair" ${available?'':'disabled'}>${icon('print',15)}两卷连打</button></div>`:''}
 ${n?`<div class="rv-extras"><button data-review="save">${icon('save',15)}${dual?'保存两卷':'保存试卷'}</button><button data-review="code">${icon('copy',15)}传题</button><span>${workHint(active.list)||'考点和难度只供老师看'}</span></div>`:''}
 </div>
 ${warn&&n?`<p class="plan-warn">${warn}</p>`:''}
 ${n?`<div class="plan-list">${active.list.map((q,i)=>proposalCard(q,i,original)).join('')}</div>`:emptyReview(emptySeeds)}
 </div></section>`;
 $('.review-controls').scrollTop=cfgScroll;
 hydrateReview();
 bindReview();
 savePlace();
}
let planObserver=null;
function hydrateReview(){
 planObserver?.disconnect();
 const images=$$('[data-plan-pic]',other);
 const show=img=>{
  const q=activeSet().list.find(q=>q.id===img.dataset.planPic);if(q)setPic(img,q)
 };
 planObserver=new IntersectionObserver(events=>events.forEach(e=>{if(e.isIntersecting){planObserver.unobserve(e.target);show(e.target)}}),{rootMargin:'600px 0px'});
 images.forEach(img=>planObserver.observe(img));
}
function useReviewForEditing(){
 const set=activeSet();if(!set?.list.length)return;
 if(plan.src==='basket'&&!plan.basketSource)plan.basketSource=[...chosen];
 loadForEdit([...set.list],{...set.options},'review')
}
function reviewOutput(mode,both){
 const sets=both?plan.sets:[activeSet()];
 if(both&&mode==='print'&&paginate(sets[0].list,sets[0].options).length%2){
  ask('两卷连打','A 卷为奇数页。如果双面打印，B 卷会从 A 卷末页背面开始。请选择单面打印，或分开打印两份。','继续打印',()=>outputPapers(sets,mode));return
 }
 outputPapers(sets,mode)
}
function savePlans(){
 const rec=plan.sets.filter(a=>a.list.length).map(a=>({id:uid(),prefs:JSON.parse(JSON.stringify(a.options)),at:new Date().toLocaleString('zh-CN',{dateStyle:'medium',timeStyle:'short'}),items:a.list.map(q=>q.crop?q:q.id)}));
 const added=rec.filter(p=>!papers.some(a=>JSON.stringify(p.prefs)===JSON.stringify(a.prefs)&&JSON.stringify(p.items)===JSON.stringify(a.items)));
 if(!added.length){toast('已在「我的试卷」中');return}
 papers.unshift(...added);if(persist())toast(`已保存 ${added.length} 份到「我的试卷」`);else papers.splice(0,added.length)
}
function bindReview(){
 const all=(sel,fn)=>$$(sel,other).forEach(b=>b.onclick=()=>fn(b));
 const reset=()=>{plan.rev=0;renderReview(true)};
 all('[data-source-pick]',b=>{planMode(b.dataset.sourcePick);reset()});
 all('[data-pack]',b=>{if(plan.set===+b.dataset.pack)return;plan.set=+b.dataset.pack;reset()});
 all('[data-plan]',b=>{
  const {plan:prop,choice}=b.dataset;
  if(prop==='policy'&&choice==='exact'&&plan.level==='dual')plan.level='middle';
  if(plan[prop]===choice)return;
  plan[prop]=choice;
  if(prop==='policy'||choice==='dual')roomForPractice();
  plan.tab=0;reset()
 });
 all('[data-length]',b=>{if(plan.size===+b.dataset.length)return;plan.size=+b.dataset.length;reset()});
 all('[data-room-mode]',b=>{
  plan.gap=+b.dataset.roomMode;
  if(plan.size===0&&plan.policy!=='exact'){renderReview();return}
  plan.sets.forEach(s=>s.options.gap=plan.gap);plan.stamp=currentStamp();renderReview()
 });
 all('[data-variant]',b=>{plan.tab=+b.dataset.variant;renderReview();toResults()});
 if($('#skipUsed'))$('#skipUsed').onchange=e=>{plan.skip=e.target.checked;reset()};
 if($('#allowTools'))$('#allowTools').onchange=e=>{plan.tools=e.target.checked;reset()};
 all('[data-swap]',b=>swapDialog(+b.dataset.swap));
 all('[data-plan-zoom]',b=>previewOnly(activeSet().list.find(q=>q.id===b.dataset.planZoom)));
 all('[data-rm]',b=>{
  const set=activeSet(),i=+b.dataset.rm;
  if(set.list.length<2)return;
  const [q]=set.list.splice(i,1);
  renderReview();toast('已从这份卷中移除',()=>{
   if(!plan.sets.includes(set)||set.list.includes(q))return;
   set.list.splice(i,0,q);renderReview()
  })
 });
 all('[data-review]',b=>{
  switch(b.dataset.review){
   case 'topics':pickTopics();break;
   case 'options':plan.more=!plan.more;renderReview();break;
   case 'more':plan.showAll=!plan.showAll;renderReview();break;
   case 'see':toResults();break;
   case 'change':window.scrollTo(0,0);break;
   case 'seeds':chooseMistakes();break;
   case 'group':manageGroups(()=>{modal.close();plan.seeds=null;renderReview()});break;
   case 'markBook':goHome();goto(teacher.lastPage||page);flagMode=true;drawStage(true);break;
   case 'back':goHome();break;
   case 'custom':{
    popup('自定题量',`<form id="customSize" class="form-grid"><label>每份希望选几道题？<input type="number" id="amount" required inputmode="numeric" min="1" max="${qs.length}" value="${plan.size||5}"></label><p class="hint">题数包含要保留的原题。题量不足时只选符合条件的题。</p><button class="btn primary">确定</button></form>`);
    $('#amount').focus();$('#amount').select();
    $('#customSize').onsubmit=e=>{e.preventDefault();plan.size=+$('#amount').value;modal.close();reset()};break
   }
   case 'fill':
    plan.policy='plus';plan.size=0;plan.level='middle';plan.tab=0;reset();toResults();break;
   case 'shuffle':shuffleActive();break;
   case 'edit':useReviewForEditing();break;
   case 'code':transferSelection(activeSet().list);break;
   case 'save':savePlans();break;
   case 'print':case 'pdf':reviewOutput(b.dataset.review,false);break;
   case 'pair':reviewOutput('print',true);break;
   case 'pairPdf':reviewOutput('pdf',true);break
  }
 })
}
function shuffleActive(){
 const tab=plan.tab,prev=plan.sets,chosenSet=activeSet(),otherSet=prev[1-tab];
 const changed=(a,b)=>a.length!==b.length||a.some(q=>!b.includes(q));
 for(let attempt=0;attempt<4;attempt++){
  ++plan.rev;rebuildPlan(true);
  const next=plan.sets[tab];
  if(!next||!changed(chosenSet.list,next.list)||(otherSet&&!changed(otherSet.list,next.list)))continue;
  if(otherSet&&(tab?meanDifficulty(next.list)<meanDifficulty(otherSet.list):meanDifficulty(next.list)>meanDifficulty(otherSet.list)))continue;
  const replacement=[...prev];replacement[tab]=next;
  plan.sets=replacement;plan.tab=tab;plan.collapsed=prev.length===1&&plan.level==='dual';
  if(plan.collapsed)next.options.title=commonTitle;
  plan.stamp=currentStamp();renderReview();toResults();
  toast(otherSet?'已更换 '+(tab?'B':'A')+' 卷，另一份保留':'已换一组',()=>{
   if(plan.sets!==replacement)return;
   plan.sets=prev;plan.stamp=currentStamp();renderReview()
  });
  return
 }
 plan.sets=prev;plan.tab=tab;plan.collapsed=prev.length===1&&plan.level==='dual';plan.stamp=currentStamp();
 toast('没有更多合适的题，可扩大复习范围')
}
function toResults(){
 const node=$('.review-output');
 if(!node)return;
 if(innerWidth<=805)node.scrollIntoView({block:'start'});else window.scrollTo(0,0)
}
function dialogCards(arr,swap=false){
 return arr.map(q=>`<article class="sibling-item"><div class="sibling-head">${teacherTag(q)}<strong>${esc(label(q))}</strong>${useNote(q)?'<span class="need">'+useNote(q)+'</span>':''}<span class="spacer"></span>
 <button class="pick${!swap&&selected(q.id)?' picked':''}" ${swap?`data-use="${q.id}"`:act('relatedPick',q.id)}>${swap?'换成这题':selected(q.id)?'已选':'选入'}</button></div>
 <div class="qbody"><img data-sibling="${q.id}" alt="${esc(q.title)}" style="width:${q.w*1.55}px;aspect-ratio:${q.w}/${q.h}"></div></article>`).join('')
}
function loadDialogImages(){
 $$('[data-sibling]',modal).forEach(img=>setPic(img,byId.get(img.dataset.sibling)))
}
function swapDialog(index){
 const set=activeSet(),rows=planAlternatives(index),q=set.list[index];
 popup('替换第 '+(index+1)+' 题',`<div class="hint">只列出与这道题相关、且没有选入当前卷的题。</div><div class="siblings">${dialogCards(rows,true)}</div>`,'peers-dialog');
 loadDialogImages();
 $$('[data-use]',modal).forEach(btn=>btn.onclick=()=>{
  const otherQ=byId.get(btn.dataset.use);set.list[index]=otherQ;modal.close();renderReview();
  restoreCard(otherQ.id);
  toast('已换成 '+label(otherQ),()=>{
   if(plan.sets.includes(set)&&set.list[index]===otherQ&&!set.list.includes(q)){
    set.list[index]=q;renderReview();restoreCard(q.id)
   }
  })
 })
}
function restoreCard(id){
 const el=$('[data-candidate="'+id+'"]');if(!el)return;
 const rect=el.getBoundingClientRect();
 if(rect.top<98||rect.top>innerHeight-130)el.scrollIntoView({block:'center'})
}
function relatedQuestions(q,hintFirst=false){
 if(!q||q.crop)return;
 const pool=ordered(relatedPool(q,true)),m=meta(q);
 popup('同类题 · '+esc(m.topic),`<div class="attention"><b>${esc(label(q))} · 教师提示</b><p>${esc(m.hint)}</p></div>
 <div class="peer-filters">${['全部','基础','巩固','综合'].map((t,i)=>`<button data-filter-peer="${i}" class="chip" aria-pressed="${!i}" ${!i||pool.some(a=>meta(a).level===i)?'':'disabled'}>${t}</button>`).join('')}</div>
 <div class="siblings"></div>
 <div class="dialog-actions stay"><button class="btn" id="trainOne">${icon('layers',16)}用这题配卷</button><button class="btn primary" data-act="close" id="finishPeer">完成 · 已选 ${chosen.length} 题</button></div>`,'peers-dialog');
 const draw=n=>{
  const filtered=pool.filter(t=>!n||meta(t).level===n);
  $('.siblings').innerHTML=dialogCards(filtered)||'<div class="small-empty">暂无可独立完成的同类题。</div>';loadDialogImages()
 };
 draw(0);
 $$('[data-filter-peer]').forEach(b=>b.onclick=()=>{
  $$('[data-filter-peer]').forEach(x=>x.setAttribute('aria-pressed',b===x));draw(+b.dataset.filterPeer)
 });
 $('#trainOne').onclick=()=>openReview('single',[q.id])
}
function toggleInRelated(q,b){
 if(!q)return;
 if(selected(q.id))chosen.splice(chosen.indexOf(q),1);else chosen.push(q);
 b.classList.toggle('picked',selected(q.id));b.textContent=selected(q.id)?'已选':'选入';
 $('#finishPeer').textContent='完成 · 已选 '+chosen.length+' 题';refresh(true)
}

// 仅本标签的浏览记录保留配题过程。地址只标明所在页面，刷新和另开链接互不干扰。
const resumeFields='src set topics seeds size level policy skip tools gap tab rev lastMode more showAll collapsed advancedOnly stamp'.split(' ');
function savePlace(){
 try{
  const book=mode==='book'&&screen==='home',edit=screen==='edit',review=screen==='review'||(edit&&editorFrom==='review');
  if(!edit&&!review&&!book){
   if(history.state?.shiti)history.replaceState(null,'');
   return
  }
  const place={v:1,book:currentBook.id,screen,mode};
  if(book||edit&&mode==='book'){
   Object.assign(place,{page,pairView,zoom,mark:flagMode?bookGroup().id:null})
  }
  if(review){
   place.plan=Object.fromEntries(resumeFields.map(k=>[k,plan[k]]));
   place.lists=plan.sets.map(s=>s.list.map(q=>q.id));
   place.basket=plan.basketSource?.map(q=>q.id)
  }
  if(edit){
   place.from=editorFrom;
   place.ids=chosen.map(q=>q.id);
  }
  history.replaceState({shiti:place},'')
 }catch{} // 私密浏览或浏览器限流时仍可正常选题、打印。
}
function restorePlan(place){
 const before={...plan};
 try{
  const r=place.plan,lists=place.lists;
  if(!r||!Array.isArray(lists)||![1,2].includes(lists.length)||!lists[r.tab])return false;
  if(!['topic','wrong','basket','single'].includes(r.src)||!['plus','exact','new'].includes(r.policy)||
    !Object.prototype.hasOwnProperty.call(arrangement,r.level)||!paperModes.some(m=>m.gap===r.gap)||
    !Number.isInteger(r.set)||r.set< -1||r.set>=lessons.sets.length||!Array.isArray(r.topics)||
    !r.topics.every(t=>groupByTopic().includes(t))||r.seeds&&!r.seeds.every(k=>byId.has(k)))return false;
  const crops=new Map([...papers.flatMap(p=>p.items),...chosen].filter(x=>x?.crop).map(q=>[q.id,q]));
  const resolve=ids=>ids.map(k=>{
   const q=byId.get(k)||crops.get(k);
   if(!q)throw Error('题目已变更');
   return q
  });
  Object.assign(plan,Object.fromEntries(resumeFields.map(k=>[k,r[k]])),{basketSource:place.basket?resolve(place.basket):null});
  // 其他标签可能刚切过错题本或调整过题篮，不能拿旧卷覆盖新的选择。
  if(currentStamp()!==plan.stamp)throw Error('选题范围已变更');
  plan.sets=lists.map((ids,i)=>({list:resolve(ids),options:planOptions(i)}));
  return true
 }catch{Object.assign(plan,before,{basketSource:null});return false}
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
const maxPage=currentBook.pages-5, jumpMax=currentBook.jump, clamp=(v,a,b)=>Math.max(a,Math.min(v,b)), commonTitle=currentBook.name+'数学练习卷';
const names=['封面','扉页','版权页','致同学','目录'];
const pName=n=>n<=0?names[n+4]:currentBook.special[n]||'第 '+n+' 页';
const targets=units.map((_,u)=>{
 const all=qs.filter(q=>q.u===u);
 const keys=[...new Set(all.map(q=>q.section))].sort((a,b)=>order(a)-order(b));
 function order(key){return key.startsWith('练习')?0:key==='例题'?4:key==='做一做'?3:1}
 return keys.map(s=>({s,items:all.filter(q=>q.section===s)}));
});
const base={title:commonTitle,gap:16,withSource:false,withName:true,spaces:{}};
const key=draftStore(currentBook);
let saved={};try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
const chosen=(saved.selected||[]).filter(q=>typeof q==='object'?q.crop:byId.has(q)).map(q=>typeof q==='object'?q:byId.get(q));
let papers=saved.papers||[], prefs={...base,...saved.prefs},editing=saved.editing||null;
let u=0, section='练习一', opened=new Set([0]), mode='list',page=currentBook.first,query='',kind='',zoom=100,screen='home',cropMode=false,focusBox='',screenBefore='',scrollYBefore=0;
const routeName=()=>location.hash.slice(1).split('&')[0];
const firstRoute=routeName();
function linkedPage(route){
 if(route==='book')return teacher.lastPage||currentBook.first;
 const n=/^book=(-?\d{1,3})$/.exec(route)?.[1];
 return n!=null&&+n>=-4&&+n<=maxPage?+n:null
}
if(firstRoute==='examples')mode='examples';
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
 modal.className=cls;modal.scrollTop=0;modal.innerHTML=`<div class="modal-head"><h2 id="modalTitle">${esc(title)}</h2>${small('close','','close','关闭')}</div><div class="modal-content">${html}</div>`;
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
  const ref=pageRef(query);if(ref)return pool.filter(ref);
  const words=query.split(/\s+/).map(normalize);
  return pool.filter(q=>{const all=normalize([q.section,isExample(q)?'例'+q.num:'',units[q.u][1],units[q.u][2],q.type,q.title,q.tags.join(''),q.search,meta(q).topic,meta(q).skill].join(''));return words.every(s=>all.includes(s))});
 }
 if(mode==='examples')return pool;
 return qs.filter(q=>q.u===u&&(!section||q.section===section));
}
function pageItems(n=page){return [...qs,...chosen.filter(q=>q.crop)].filter(q=>q.boxes.some(b=>b[0]===n))}
function visible(){
 if(useSpread())return distinct(spreadNumbers().flatMap(n=>pageItems(n)));
 if(mode==='book')return pageItems();
 const all=filtered();
 if(kind==='@new'){const used=historyIds();return all.filter(q=>!used.has(q.id))}
 if(kind==='@papers')return all.filter(q=>canSuggest(q));
 if(kind==='@wrong')return all.filter(q=>isWrong(q.id));
 if(kind.startsWith('@'))return all.filter(q=>meta(q).level===+kind.slice(1));
 return all.filter(q=>!kind||q.type===kind)
}
function listFilters(all,types){
 const group=(title,items)=>`<optgroup label="${title}">${items.map(([key,text])=>`<option value="${key}" ${kind===key?'selected':''}>${text}</option>`).join('')}</optgroup>`;
 return `<label class="filter"><select id="kind" aria-label="按难度、使用情况或题型筛选"><option value="">筛选题目</option>
 ${group('按难度',[['@1','基础题'],['@2','巩固题'],['@3','综合题']])}
 ${group('按用途',[['@papers','独立作答'],['@new','未用过'],['@wrong','已记错题']])}
 ${group('按题型',types.map(t=>[t,t==='其他'?'问答题':t]))}</select>${icon('down',14)}</label>`
}
function drawToc(){
 const top=toc.querySelector('.tree')?.scrollTop||0;
 if(mode==='examples'){
  toc.innerHTML=`<div class="bookhead"><div class="cover"><img src="${bookCover}" alt=""></div>
  <div><strong>数学 ${currentBook.name}</strong><span>人教版 <em>·</em> 例题练习</span></div>${small('closePanel','','close','收起目录','side-close')}</div>
  <div class="toc-title"><b>按单元选例题</b></div>
  <div class="tree example-tree">${exampleGroups.map(g=>`<div class="branch ${g.i===exampleUnit?'current':''}"><div class="tree-line">
   <button class="unit" ${act('exampleUnit',g.i)} aria-pressed="${g.i===exampleUnit}">
    ${g.tag?`<span class="unit-id">${g.tag}</span>`:icon('layers',17)}${g.title}<small>${g.count}</small>
   </button></div></div>`).join('')}</div>
  <div class="source-line">${icon('book',14)}点页码可对照教材原页</div>`;
  $('.tree',toc).scrollTop=top;
  return;
 }
 toc.innerHTML=`<div class="bookhead"><button class="cover" ${act('goto',-4)} title="查看教材封面"><img src="${bookCover}" alt="人教版数学${currentBook.name}封面"></button>
 <div><strong>数学 ${currentBook.name}</strong><span>人教版 <em>·</em> 小学</span></div>${small('closePanel','','close','关闭目录','side-close')}</div>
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
 ${q.note?'<div class="inline-note">'+esc(q.note)+'</div>':''}${cardFoot(q)}</article>`
}
function hero(all){
 let title=units[u][2],tag=units[u][1],info;
 if(mode==='examples'){
  title='例题练习';tag='学生版';
  info=`<b>${all.length} 道例题</b><i></i>已去掉讲解和答案`;
 }else if(query){title='搜索结果';tag='全册';info=`“${esc(query)}” <i></i> ${all.length} 道题`}
 else{
 const a=all[0]?.page||units[u][0],b=all.at(-1)?.end||all.at(-1)?.page||a;
 const range=section?[a,b]:[units[u][0],(units[u+1]?.[0]||currentBook.last+1)-1];
 info=`<b>${section||'单元全部'}</b><i></i>第 ${range[0]}${range[1]===range[0]?'':'–'+range[1]} 页<i></i>共 ${all.length} 道题`
 }
 return `<div class="hero"><div class="hero-copy"><h1>${title}<span>${tag}</span></h1><div class="desc">${info}</div></div><img src="geometry.svg" alt=""></div>`
}
function drawStage(top=false){
 syncNav();
 const ex=mode==='examples';
 document.body.classList.toggle('is-flagging',mode==='book'&&flagMode);
 document.body.classList.toggle('spread-open',useSpread());
 lazy.disconnect();const all=filtered(),arr=visible(),types=[...new Set(all.map(q=>q.type))];
 const btns=ex?`<label class="filter example-filter"><select id="exampleUnit" aria-label="筛选例题单元">${exampleGroups.map(g=>`<option value="${g.i}" ${g.i===exampleUnit?'selected':''}>${g.title}</option>`).join('')}</select>${icon('down',14)}</label>`:
 `<div class="switch"><button ${act('mode','list')} class="${mode==='list'?'on':''}">${icon('list',17)}题目列表</button><button ${act('mode','book')} class="${mode==='book'?'on':''}">${icon('book',17)}教材原页</button></div>`;
 const select=mode==='book'&&flagMode?'<button id="retrainFromBook" class="text-btn" data-act="wrongs">错题重练</button>':`<button class="select-all" data-act="selectAll"></button>`;
 if(mode==='list'||ex){
 const p=pageQuery();
 stage.innerHTML=hero(all)+(ex?'':teacherShortcuts())+`<div class="tools">${btns}<div class="tools-r">${listFilters(all,types)}${select}</div></div>
 ${query?`<div class="search-bar"><button data-act="resetSearch">${icon('back',16)}${ex?'清除搜索':'返回目录'}</button>${p!==null&&p<=maxPage&&!ex?`<button ${act('goto',p)}>查看教材${pName(p)} ${icon('jump',14)}</button>`:''}</div>`:''}
 ${kind||teacher.groups.length>1?`<div class="match-info">${kind?`<b>筛出 ${arr.length} 题</b><button data-act="noFilter">清除筛选</button>`:''}<button data-act="groups">${icon('flag',14)}<span>${listName()}错题本</span>${icon('down',13)}</button></div>`:''}
 <div class="cards">${arr.map(card).join('')||'<div class="panel nothing">'+icon('search',32)+'<h3>没有找到匹配的题目</h3><p>试试其他关键词，或在教材原页中框选。</p><button class="btn" data-act="resetSearch">返回选题</button></div>'}</div>
 <div class="endline">${ex?'共 '+arr.length+' 道例题':query?arr.length+' 道匹配题目':nextSection()}</div>`;
 $$('[data-pic]',stage).forEach(el=>lazy.observe(el));
 }else if(useSpread()){
 spreadView(btns,select);
 }else{
 stage.innerHTML=`<div class="tools orig-tools">${btns}<div class="tools-r"><button class="btn crop-btn flip-layout" data-act="spread" aria-pressed="false" ${cropMode?'hidden':''}>${icon('dual',16)}双页看书</button><button class="btn crop-btn ${cropMode?'active':''}" ${flagMode?'hidden':''} data-act="crop">${icon('crop',16)}${cropMode?'取消框选':'手动框选'}</button>${select}</div></div>
 <section class="panel bookview"><div class="reader-sticky"><div class="reader-bar">
 <div class="reader-nav">${small('prev','','left','上一页','',page<=-4)}
 <form id="pageform"><input id="pageNum" value="${page>0&&page<=jumpMax?page:pName(page)}" aria-label="跳转教材页码" inputmode="numeric" maxlength="3"><span> / ${jumpMax}</span></form>
 ${small('next','','right','下一页','',page>=maxPage)}</div>
 <div class="reader-tools"><button class="jump-btn" data-act="jumpPage">${icon('grid',15)}跳页</button>${small('scale','-25','minus','缩小','',zoom<=75)}<button data-act="fit" title="恢复默认大小">${zoom}%</button>${small('scale','25','plus','放大','',zoom>=225)}</div>
 </div>${cropMode?'':pageStrip(arr)}</div><div class="reader-note">${cropMode?'在原页上拖出矩形，松开后确认题目范围。':arr.length?'点击框内选题 · 本页有 '+arr.length+' 道可选题目'+(arr.some(isExample)?' · 例题不含解答':''):'本页没有预设题目，可用「手动框选」取题。'}</div>
 <div class="paper-scroll"><div id="bookimg" class="${cropMode?'cropping':zoom>100?'zoomed':''}" style="width:${zoom}%"><img draggable="false" alt="数学教材${pName(page)}">${hotspots(arr)}<div class="marquee" hidden></div></div></div>
 <div class="page-foot"><button data-act="prev" ${page<=-4?'disabled':''}>${icon('left',16)}上一页</button><button data-act="jumpPage">${pName(page)}</button><button data-act="next" ${page>=maxPage?'disabled':''}>下一页${icon('right',16)}</button></div></section>`;
 const el=$('#bookimg img');setPic(el,{file:'p'+(page+4)});initCrop();bindPageGestures();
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
function hotspots(arr,n=page){
 return arr.map(q=>q.boxes.filter(b=>b[0]===n).map(([,l,t,r,b],i)=>`<button data-hit="${q.id}" ${act('bookPick',q.id)} class="hot ${i?'continuation':''}" aria-label="${esc(q.title)}" title="${esc(label(q)+' '+q.title)}" style="left:${l}%;top:${t}%;width:${r-l}%;height:${b-t}%">${i?'':'<span></span>'}</button>`).join('')).join('');
}
function updateSelection(){
 const arr=visible(),all=arr.length>0&&arr.every(q=>selected(q.id)),btn=$('.select-all');
 if(btn){btn.disabled=!arr.length;btn.innerHTML=`<span class="cb ${all?'checked':''}">${all?icon('check',13):''}</span>${all?'取消全选':'全选'}`;btn.setAttribute('aria-pressed',all)}
 $$('[data-question]').forEach(el=>{
 const q=item(el.dataset.question),on=selected(q.id);
 if(on!==el.classList.contains('selected')){el.classList.toggle('selected',on);$('.pick',el).outerHTML=choice(q)}
 });
 $$('[data-hit]').forEach(el=>{const on=selected(el.dataset.hit);el.classList.toggle('selected',on);el.setAttribute('aria-pressed',on);if(el.firstElementChild)el.firstElementChild.innerHTML=icon(on?'check':'plus',13)});
 if(mode==='book')updatePageMarks();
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
 const ordered=n?paginate(chosen,prefs):[],auto=screen==='home'&&n?proposedBalance(ordered):null;
 const pages=auto?.pages||ordered,countPages=pages.length;
 if(prefs.copies>1&&!stripInfo(pages,prefs,prefs.copies))delete prefs.copies;
 const estimate=prefs.copies>1?'一纸 '+prefs.copies+' 份':'预计 '+countPages+' 页 A4';
 basket.innerHTML=`<div class="basket-head"><h2>${icon('basket',21)}试题篮<span class="count">${n}</span></h2><button class="clear" data-act="clear" ${n?'':'disabled'}>${icon('trash',15)}清空</button>${small('closePanel','','close','收起试题篮','side-close')}</div>
 ${mode==='examples'&&exampleCount&&exampleCount<n?`<div class="mix-note">例题 ${exampleCount} 道，其他 ${n-exampleCount} 道<button data-act="onlyExamples">只留例题</button></div>`:''}
 ${n?`<div class="basket-items">${chosen.map((q,i)=>row(q,i)).join('')}</div><div class="basket-summary">已选 <b>${n}</b> 道题<span>${estimate}</span></div>`:
 `<div class="empty"><img src="empty.svg" alt=""><b>还没有选题</b><p>点击题目，加入试题篮</p></div>`}
 ${n?`<div class="basket-quick"><button data-act="reviewBasket">${icon('layers',15)}分层配题</button><button data-act="transfer">${icon('copy',15)}传题</button><button data-act="random">${icon('dice',15)}随机</button></div>`:''}
 ${basketBalance(auto)}
 ${n&&printNotes(chosen)?`<div class="basket-note">${esc(printNotes(chosen))}${appendixButton(chosen)}</div>`:''}
 <div class="basket-actions ${n?'ready':''}">
 ${!n?`<button class="btn primary" data-act="review">${icon('target',18)}复习组卷</button><button class="btn random" data-act="random">${icon('dice',17)}随机选题</button>`:`<button class="btn generate" data-act="generate">${icon('eye',16)}预览排版</button><button class="btn primary" data-act="direct">${icon('print',17)}直接打印</button>`}</div>`;
 const list=$('.basket-items',basket);if(list)list.scrollTop=end?list.scrollHeight:old;
 $('#dock').innerHTML=`<button data-act="showToc">${icon('toc')}目录</button><button data-act="showBasket">${icon('basket')}题篮<b>${n}</b></button>${!n?`<button class="btn" data-act="random">随机选题</button><button class="btn primary" data-act="review">复习组卷</button>`:`<button class="btn" data-act="generate">预览排版</button><button class="btn primary" data-act="direct">${icon('print',16)}打印 · ${prefs.copies>1?prefs.copies+'份':countPages+'页'}</button>`}<div class="mark-dock"><button class="btn" data-act="flagMode">返回选题</button><button id="flagPractice" class="btn primary" data-act="wrongs" ${mistakes().length?'':'disabled'}>${icon('target',16)}错题重练 · ${mistakes().length}题</button></div>`;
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
 if(remove)toast(q.crop?'已移除框选题':'已移除 '+short(q),()=>{if(!selected(q.id)){chosen.splice(i,0,q);refresh(false,true)}})
}
function move(id,next){
 const i=chosen.findIndex(q=>q.id===id);
 if(i<0||i===next||next<0||next>=chosen.length)return;
 preserveOrder();const [q]=chosen.splice(i,1);chosen.splice(next,0,q);refresh()
}
function openRandom(){
 const current=visible().filter(q=>!q.crop);
 const ex=mode==='examples'||(mode==='list'&&!query&&section==='例题');
 const all=ex?examples:qs,unit=all.filter(q=>q.u===u);
 const range=ex?[current,all]:[current,unit,all];
 const labels=ex?['当前列表的例题','全册例题']:['当前'+(mode==='book'?'页':query?'搜索结果':'列表'),units[u][2]+' · 整个单元','整册教材'];
 if(ex&&current.length===all.length){range.shift();labels.shift()}
 const count=list=>list.filter(q=>!selected(q.id)).length;
 const def=ex||kind||query&&count(current)>0?0:count(unit)>=10?1:2;
 popup(ex?'随机选例题':'随机选题',`<div class="form-grid"><label>选题范围<select id="scope">${labels.map((t,i)=>`<option value="${i}" ${i===def?'selected':''}>${t}（还可选 ${count(range[i])} 题）</option>`).join('')}</select></label>
 <label>题型<select id="qtype"><option value="">全部题型</option>${[...new Set(all.map(q=>q.type))].map(t=>`<option value="${t}">${t==='其他'?'问答题':t}</option>`).join('')}</select></label>
 <label class="random-safe"><input type="checkbox" id="independent" ${ex?'':'checked'}>只选能独立完成的纸笔题</label>
 <label>新增题数</label><div class="num-row"><button class="btn" data-n="5">5 题</button><button class="btn" data-n="10">10 题</button><button class="btn" data-n="20">20 题</button><input type="number" min="1" id="randomCount" value="10" aria-label="自定义题数"></div>
 <p class="hint" id="hint"></p><button class="btn primary" id="sample">加入试题篮</button></div>`);
 const scope=$('#scope'),typ=$('#qtype'),amount=$('#randomCount'),add=$('#sample');
 const candidates=()=>range[+scope.value].filter(q=>!selected(q.id)&&(!typ.value||q.type===typ.value)&&(!$('#independent')?.checked||meta(q).use==='独立'));
 function check(){
 const n=candidates().length,k=+amount.value;amount.max=n;
 add.disabled=!Number.isInteger(k)||k<=0||k>n;
 $('#hint').textContent=!n?'这个范围没有更多题目了，请换一个范围。':add.disabled?'请输入 1 到 '+n+' 之间的整数。':'可选 '+n+' 道，已自动排除篮中题目。';
 $$('[data-n]').forEach(btn=>{btn.disabled=+btn.dataset.n>n;btn.classList.toggle('active',+btn.dataset.n===k)});
 }
 $$('[data-n]').forEach(btn=>btn.onclick=()=>{amount.value=btn.dataset.n;check()});
 amount.oninput=check;scope.onchange=typ.onchange=()=>{amount.value=Math.max(1,Math.min(candidates().length,Number(amount.value)||10));check()};if($('#independent'))$('#independent').onchange=scope.onchange;scope.onchange();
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
 if(mode==='book')seenPage(page);
 closePanel();drawToc();drawStage(true);
}
function goto(n,id=''){
 if(!Number.isInteger(n)||n< -4||n>maxPage)return;
 if(modal.open)modal.close();
 if(mode!=='book')flagMode=false;
 closePanel();resetSearch();mode='book';page=n;seenPage(n);u=unitOf(n);cropMode=false;focusBox=id;opened=new Set([u]);
 const q=item(id)||pageItems().find(q=>!q.crop);
 section=q&&!q.crop?q.section:'';drawToc();drawStage(true)
}
function jumpValue(str){
 const n=str.trim()===''?NaN:Number(str);
 if(!Number.isInteger(n)||n<1||n>jumpMax){toast('请输入 1 到 '+jumpMax+' 的教材页码');return}
 goto(n)
}
function jumpDialog(){pagePicker()}
function syncNav(){
 const ex=mode==='examples'&&screen==='home',rv=screen==='review';
 if((screen==='home'||rv)&&location.protocol.startsWith('http')){
  const route=rv?'review':ex?'examples':mode==='book'?'book='+page:'';
  if(routeName()!==route&&!(route===''&&routeName().startsWith('k='))){
   const dest=window.edition?window.edition.target(route):location.pathname+location.search+(route?'#'+route:'');
   try{history.replaceState(null,'',dest)}catch{}
  }
 }
 $('#selectNav').classList.toggle('active',screen==='home'&&!ex);
 $('#exampleNav').classList.toggle('active',ex);
 $('#reviewNav').classList.toggle('active',rv);
 $('#libraryNav').classList.toggle('active',screen==='library');
 for(const btn of $$('.nav-tab')){
   if(btn.classList.contains('active'))btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current')
 }
 search.placeholder=ex?'搜索例题、知识点或页码':'考点、页码或题号，如 '+currentBook.search[0];
 search.setAttribute('aria-label',ex?'搜索例题':'搜索全册题目');
 document.body.classList.toggle('in-examples',ex);
 if(screen==='home'||screen==='library')savePlace();
}
function showExamples(index=-1){
 mode='examples';exampleUnit=index;cropMode=false;
 resetSearch();scrollYBefore=0;goHome();
}
function view(s){
 if(s!==screen)$('#notice').classList.remove('on');closePanel();screen=s;
 document.body.classList.toggle('in-review',s==='review');
 $('#workspace').hidden=s!=='home';other.hidden=s==='home';syncNav();
 document.body.dataset.view=s;
 if(s!=='home')search.value='';else search.value=query;
 if(s==='home')other.innerHTML='';
 if(s!=='home')$('.topbar').classList.remove('searching')
}
function goHome(){
 if(modal.open)modal.close();view('home');drawToc();drawStage();drawBasket();window.scrollTo(0,scrollYBefore);persist();
}
const samples=currentBook.samples.map(([id,title,intro,ids])=>({
 id,intro,items:ids.split(' '),prefs:{...base,title,spaces:{}}
}));
function library(){
 if(screen==='home')scrollYBefore=window.scrollY;
 view('library');window.scrollTo(0,0);
 other.innerHTML=`<section class="library"><div class="lib-head"><h1>我的试卷</h1><div class="lib-buttons"><button class="btn" data-act="receive">${icon('copy',16)}接收选题</button><button class="btn primary" data-act="home">${icon('book')}继续选题</button></div></div>
 <p>已保存 ${papers.length} 份 · 仅存储在当前浏览器</p>${recentPapers()}
 <div class="saved-list">${papers.map(p=>`<article class="saved panel"><div class="saved-icon">${icon('file',31)}</div><div><h3>${esc(p.prefs.title||commonTitle)}</h3><p>${p.items.length} 道题 · ${p.prefs.copies>1?'一纸 '+p.prefs.copies+' 份 · ':''}${esc(p.at)}</p></div><div class="saved-btns"><button class="btn" ${act('record',p.id)}>记错题</button><button class="btn" ${act('printSaved',p.id)}>${icon('print',15)}打印</button><button class="btn" ${act('restore',p.id)}>打开试卷</button>${small('deletePaper',p.id,'trash','删除试卷')}</div></article>`).join('')||'<div class="panel lib-intro"><img src="empty.svg" alt=""><div><b>还没有保存试卷</b><p>生成试卷后点击「保存试卷」，下次可以继续编辑。</p></div></div>'}</div>
 <h2 id="sampleHeading" class="samples-title">可编辑样卷</h2><div class="samples">${samples.map((p,i)=>`<div class="panel sample"><span class="sample-flag">${p.items.length}<small>题</small></span><h3>${p.prefs.title}</h3><p>${p.items.length} 道题 · ${paginate(p.items.map(id=>byId.get(id)),p.prefs).length} 页 A4 · ${p.intro}</p><button class="btn" ${act('restore',p.id)}>使用样卷 ${icon('arrow',15)}</button></div>`).join('')}</div></section>`
}
function openSamples(){
 library();
 requestAnimationFrame(()=>$('#sampleHeading')?.scrollIntoView({block:'start'}))
}
function savePaper(asNew=false){
 const id=!asNew&&editing?editing:uid();
 const rec={id,prefs:JSON.parse(JSON.stringify(prefs)),items:packed(),at:new Date().toLocaleString('zh-CN',{dateStyle:'medium',timeStyle:'short'})};
 papers=[rec,...papers.filter(p=>p.id!==id)];editing=id;
 if(persist()){toast('已保存到「我的试卷」');renderEditor(false)}
}
function restorePaper(id){
 const p=[...papers,...teacher.outbox,...samples].find(a=>a.id===id);if(!p)return;
 function load(){chosen.splice(0,chosen.length,...p.items.map(x=>typeof x==='object'?x:byId.get(x)).filter(Boolean));prefs={...base,...p.prefs,spaces:{...p.prefs.spaces}};editing=p.intro||p.format?null:id;editorFrom='library';persist();renderEditor()}
 if(chosen.length&&(JSON.stringify(packed())!==JSON.stringify(p.items)||JSON.stringify(prefs)!==JSON.stringify(p.prefs))){
 const dirty=!papers.some(t=>JSON.stringify(t.items)===JSON.stringify(packed())&&JSON.stringify(t.prefs)===JSON.stringify(prefs));
 ask('切换试卷',dirty?'打开后，当前选题和排版会保存在「我的试卷」里，方便稍后继续编辑。':'打开后，试题篮将切换到你选择的这份试卷。','打开',()=>{
 if(dirty){const backup={id:uid(),items:packed(),prefs:JSON.parse(JSON.stringify(prefs)),at:'切换前自动保存 · '+new Date().toLocaleString('zh-CN',{dateStyle:'medium',timeStyle:'short'})};papers.unshift(backup);if(!persist())return}
 load()
 });
 }else load()
}
function help(){
 popup('老师怎么用拾题',`<div class="how">
 <h3>从左上角换年级</h3><p>点当前年级就能切换教材。试题篮、错题本和已存试卷按册分开，换回来还在。收到另一册的选题码，可以直接粘贴，再点提示切换。</p>
 <h3>知道书上页码，直接点题号</h3>
 <p>在「教材选题」里点「页码选题」，输入纸书页码。可以连续改页码、点题号，最后点「完成」。也可以搜“${currentBook.search[1]}”“${currentBook.search[2]}”或“${currentBook.search[3]}”。「筛选题目」可以只看基础题、已记错题或未用过的题。</p>
 <h3>翻着课本挑题</h3>
 <p>点「教材原页」，点题框或上方题号加入题篮。手机在原始大小下左右滑动翻页，放大后拖动看细节。电脑用左右方向键，宽屏可以点「双页看书」。题号前的“做”指做一做，“例”指例题。想单独取小问，切回单页后手动框选，留意不要框进解答。</p>
 <h3>刚批完作业，重练错题</h3>
 <p>在原页点「记错题」，确认错题本名称，点做错的题号，再点「错题重练」。如果改的是打印卷，去「我的试卷」找到那份卷，按卷面题号记错。按班级、小组或学生代号分本，已掌握的题可以从错题本移除。</p>
 <h3>同一个考点，出两份卷</h3>
 <p>点「复习组卷」，按考点、错题本或已选题配卷。可选原题重做、加练同类或只练同类。「分层两份」的 A 卷侧重基础，B 卷多练变式。题目和难度建议可人工调整，学生卷上只标 A、B。没有合适的题会提示，不跨范围凑数。</p>
 <h3>把例题给学生独立做</h3>
 <p>点「例题练习」，按单元挑题。「P」后面是页码，老师可查看原页讲解。选入题篮和打印用的是去掉解答的学生版。</p>
 <h3>排版与答题空间</h3>
 <p>「预览排版」会试排整份卷，短题可以并排。新卷如果有一页只用到一半左右，系统会尝试移动一道题。试题篮可点「保持原序」，预览时可点「恢复原序」。手动调整过题序的卷子会按指定顺序打印。点题面可放大或单独调留白。手机点「排版与题序」可开关短题并排、答题辅助线和出处。若移动一道题能少印一页，预览会提示移动位置，点「调序省 1 页」后仍能恢复原序。</p>
 ${qs.some(q=>q.trueSize)?'<h3>测量与剪纸</h3><p>量长度的题保留教材原尺寸。请选择 A4、实际大小（100%）打印，用直尺核对页脚标线是否正好是 5 厘米。需要剪纸的题可在试题篮或预览里单独下载附页，建议单面打印，方便剪下。</p>':''}
 <h3>怎样省纸</h3>
 <p>在复习组卷中点「1 页」，或对少数错题点「同类题凑一页」。手选的原题始终保留。点「预览排版」可以改标题、调题序、比较省纸、标准和宽松三档页数。短练习可选「2 份同题」或「3 份同题」，印后沿虚线剪开，题图保持正常大小。</p>
 <h3>选完直接印，或传到电脑</h3>
 <p>点「直接打印」或「打印」，选 A4 纵向、实际大小，关闭浏览器页眉页脚。手机选好后在题篮点「传题」，将选题码传到电脑，在电脑端「我的试卷 → 接收选题」粘贴，顺序保留。打印预览或导出后，这台设备会保留最近 12 份，常用的卷请另点「保存试卷」。</p>
 <p class="hint">人教版《数学》${currentBook.name}。仅供个人学习使用。错题本和试卷只保留在当前浏览器，清除数据前请下载 PDF。完整入口可查看原书讲解，给学生发作业时请使用 PDF 或纸质卷。</p></div>`)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 if(b.matches('article')&&e.target.closest('button,a,input,select'))return;
 const name=b.dataset.act,v=b.dataset.v,id=item(v),num=+v;
 switch(name){
 case 'shelf':openShelf();break;
 case 'home':goHome();break;
 case 'review':openReview();break;
 case 'reviewBasket':openReview('basket');break;
 case 'wrongs':openReview('wrong');break;
 case 'reviewTopic':openReview('topic');break;
 case 'wrong':setWrong(id);break;
 case 'flagMode':flagMode=!flagMode;drawStage();break;
 case 'groups':manageGroups();break;
 case 'noFilter':kind='';drawStage(true);break;
 case 'forget':forgetRecord(v);break;
 case 'editorBack':if(editorFrom==='review'){openReview();toResults()}else if(editorFrom==='library')library();else goHome();break;
 case 'record':recordByNumber(v);break;
 case 'bookPick':bookButton(v);break;
 case 'related':case 'hint':relatedQuestions(id,name==='hint');break;
 case 'direct':printSelected();break;
 case 'transfer':transferSelection();break;
 case 'receive':receiveSelection();break;
 case 'printSaved':printSaved(v);break;
 case 'relatedPick':toggleInRelated(id,b);break;
 case 'reviewAdd':useReviewForEditing();break;
 case 'browse':{
  if(mode==='examples'||screen==='home'||b.classList.contains('brand')){resetSearch();mode='list';scrollYBefore=0;cropMode=flagMode=false}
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
 }else{mode='list';flagMode=false;cropMode=false;kind='';drawStage(true)}
 break;
 case 'prev':turnBook(-1);break;
 case 'next':turnBook(1);break;
 case 'spread':pairView=!pairView;zoom=100;cropMode=false;drawStage(true);break;
 case 'singlePage':pairView=false;zoom=100;goto(num);break;
 case 'jumpPage':jumpDialog();break;
 case 'scale':case 'fit':zoom=name==='fit'?100:clamp(zoom+num,75,225);drawStage();break;
 case 'crop':flagMode=false;cropMode=!cropMode;drawStage();break;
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
 case 'lockOrder':preserveOrder();refresh();break;
 case 'undoBalance':undoBalance();break;
 case 'generate':if(chosen.length){prepareSelection();scrollYBefore=window.scrollY;editorFrom='home';renderEditor()}break;
 case 'save':savePaper();break;
 case 'saveAs':savePaper(true);break;
 case 'deletePaper':ask('删除这份试卷？','删除后仍会保留当前试题篮。','删除',()=>{papers=papers.filter(p=>p.id!==v);if(editing===v)editing=null;persist();library()});break;
 case 'restore':restorePaper(v);break;
 case 'download':exportPdf();break;
 case 'appendix':downloadAppendix(v);break;
 case 'print':printPaper();break;
 case 'qspace':{
 const [k,delta]=v.split(':'),current=Number(b.closest('.room').dataset.room);
 prefs.spaces[k]=clamp(Math.round((current+Number(delta))*10)/10,0,answerLimit(item(k)));updatePaper();persist();break}
 }
});
function searchNow(){
 const value=search.value.trim();
 if(screen!=='home'){mode='list';view('home');drawBasket()}
 if(mode!=='examples')mode='list';
 query=search.value=value;kind='';cropMode=flagMode=false;drawToc();drawStage(true)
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
 if(e.key==='ArrowLeft')turnBook(-1);else if(e.key==='ArrowRight')turnBook(1)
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
 if(routeName()==='library')library();
 else if(routeName()==='examples')showExamples();
 else if(routeName()==='review')openReview();
 else if(routeName()==='samples')openSamples();
 else if(linkedPage(routeName())!==null){
  const n=linkedPage(routeName());
  if(screen!=='home')view('home');
  flagMode=false;zoom=100;goto(n);drawBasket()
 }else if(mode!=='list'||screen!=='home'){
  mode='list';flagMode=cropMode=false;resetSearch();scrollYBefore=0;goHome()
 }
});
if(!navigator.platform.includes('Mac'))$('#shortcut').textContent='Ctrl K';
function beginPicking(){
 restoreReading();
 const entry=history.state?.shiti,place=entry?.v===1&&(entry.book||bookshelf[0].id)===currentBook.id?entry:null;
 const previous=place?.screen==='edit'&&chosen.length&&JSON.stringify(place.ids)===JSON.stringify(chosen.map(q=>q.id));
 const last=(previous||location.protocol==='file:'&&place?.screen==='home')&&place.mode==='book'?place.page:linkedPage(firstRoute);
 if(last!==null&&Number.isInteger(last)&&last>=-4&&last<=maxPage){
  mode='book';
  if(place?.page===last){
   pairView=!!place.pairView;zoom=clamp(+place.zoom||100,75,225);
   flagMode=!!place.mark&&bookGroup().id===place.mark
  }
  goto(last)
 }
 drawBasket();
 if(previous){
  if(place.from==='review'&&restorePlan(place))editorFrom='review';
  else editorFrom=place.from==='library'?'library':'home';
  renderEditor();return
 }
 if(firstRoute==='samples'){openSamples();return}
 if(firstRoute==='library'||firstRoute==='receive'){
  library();if(firstRoute==='receive')receiveSelection(takeCode());return
 }
 if(firstRoute==='review'||place?.screen==='review'&&location.protocol==='file:'){
  if(place?.screen==='review'&&restorePlan(place)){view('review');renderReview()}
  else openReview('topic');
  return
 }
 if(mode!=='book'){drawToc();drawStage()}
}
// 离线版分文件加载，所依赖的选择器和状态全部就绪后，再接收浏览器事件。
window.addEventListener('resize',sizePaper);
window.addEventListener('afterprint',clearDeck);
wideBook.addEventListener('change',()=>{
 if(mode==='book'&&screen==='home'&&pairView){drawStage();drawBasket()}
});
beginPicking();

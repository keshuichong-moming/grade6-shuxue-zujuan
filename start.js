'use strict';
(() => {
  const saveAs = 'shiti-pep6-book-access-v1';
  const bookPath = document.documentElement.dataset.path || '';
  const entries = document.documentElement.dataset.entries?.split(',') || ['index.html'];
  const gate = document.querySelector('#opening');
  const note = document.querySelector('#open-note');
  const form = document.querySelector('#open-form');
  const input = document.querySelector('#book-link');
  const retry = document.querySelector('#retry');
  const encoder = new TextEncoder();
  const valid = s => /^[\w-]{22}$/.test(s || '');
  const linkKey = hash => new URLSearchParams(hash.slice(1)).get('k');

  const starter = document.querySelector('#firstAssets');
  const ready = starter ? JSON.parse(starter.textContent) : {};
  starter?.remove();
  let opened = '', working = false;
  function getSaved(){
    try { return localStorage.getItem(saveAs); } catch { return null; }
  }
  function showForm(message){
    note.textContent = message;
    form.hidden = false;
    input.focus({preventScroll:true});
  }
  function failNetwork(){
    note.textContent = '教材暂时没加载出来，请检查网络后重试。';
    retry.hidden = false;
  }
  retry.onclick = () => location.reload();
  form.onsubmit = event => {
    event.preventDefault();
    let hash = '', entry = '';
    try {
      const paste = new URL(input.value.trim());
      hash = paste.hash;
      entry = paste.pathname.split('/').pop() || 'index.html';
    } catch {}
    if (!valid(linkKey(hash))) {
      showForm('链接不完整，请复制包含 # 后面内容的完整网址。');
      return;
    }
    const here = location.pathname.split('/').pop() || 'index.html';
    if (entry!==here && entries.includes(entry)) {
      location.replace(new URL(entry+hash,location.href));
      return;
    }
    history.replaceState(null,'',location.pathname + hash);
    input.value = '';
    openBook();
  };
  const pause = ms => new Promise(resolve=>setTimeout(resolve,ms));
  async function getBytes(id,dir){
    if (dir===bookPath && Object.prototype.hasOwnProperty.call(ready,id)) {
      return Uint8Array.from(atob(ready[id]), c=>c.charCodeAt(0));
    }
    const path = 'assets/' + dir + id + '.bin' + (id==='catalog'?'?v=3.0.0':'');
    if (id==='catalog' && window.earlyCatalog) {
      const data=await window.earlyCatalog;
      delete window.earlyCatalog;
      if (data?.byteLength) return new Uint8Array(data);
    }
    for (let attempt=0;attempt<3;attempt++) {
      if (attempt) {
        if (id==='catalog') note.textContent='正在重新连接教材…';
        await pause(attempt*650);
      }
      const controller = new AbortController();
      const deadline = setTimeout(()=>controller.abort(), id==='catalog'?12000:25000);
      try {
        const response = await fetch(path,{credentials:'omit',signal:controller.signal,
          cache:attempt?'reload':'default'});
        if (!response.ok) throw new Error('教材加载失败');
        return new Uint8Array(await response.arrayBuffer());
      } catch(error) {
        if (attempt===2) throw error;
      } finally {
        clearTimeout(deadline);
      }
    }
  }
  async function fetchFile(id,key,dir=bookPath){
    const data = await getBytes(id,dir);
    const output = await crypto.subtle.decrypt({name:'AES-GCM', iv:data.subarray(0,12),
      additionalData:encoder.encode(dir+id)}, key, data.subarray(12));
    if (dir===bookPath) delete ready[id];
    return output;
  }
  async function readCatalog(key){
    if (ready.catalogGzip && typeof DecompressionStream === 'function') {
      const bytes = await fetchFile('catalogGzip',key);
      try {
        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
        return await new Response(stream).arrayBuffer();
      } catch { /* 部分早期浏览器只支持部分压缩方式，继续使用原版目录。 */ }
    }
    return fetchFile('catalog',key);
  }
  function loadApp(attempt=0){
    const script = document.createElement('script');
    const packed = document.querySelector('#firstProgram');
    script.onerror = () => {
      script.remove();
      if (attempt<2) setTimeout(()=>loadApp(attempt+1),750);
      else failNetwork();
    };
    const finish = () => {
      if (!document.querySelector('#stage .question, .review-layout, .bookview, .editor-head, .library .samples')) {
        failNetwork();
        return;
      }
      document.body.classList.remove('opening');
      gate.remove();
      // 刷新后可能直接回到试卷预览，等预览容器实际可见再按宽度缩放。
      if (document.querySelector('#sheets')) window.sizePaper?.();
    };
    if (packed) {
      script.textContent = packed.textContent;
      packed.remove();
      document.head.appendChild(script);
      script.remove();
      finish();
      return;
    }
    // 浏览器缓存了之前的入口页面时，继续支持单独加载和重试。
    script.src = 'app.js?v=3.0.0' + (attempt?'&retry='+attempt:'');
    script.onload = finish;
    document.head.appendChild(script);
  }
  async function openBook(){
    if (working) return;
    const token = linkKey(location.hash) || getSaved();
    if (!valid(token)) return showForm('请用收到的完整链接打开，也可以粘贴到这里。');
    if (!window.crypto?.subtle) {
      note.textContent = '请用新版浏览器打开以 https 开头的完整链接。';
      return;
    }
    form.hidden = true;
    note.textContent = '正在打开教材…';
    working = true;
    try {
      const bytes = Uint8Array.from(atob(token.replace(/-/g,'+').replace(/_/g,'/')+'=='), c=>c.charCodeAt(0));
      const key = await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt']);
      const catalog = await readCatalog(key);
      window.BOOK = JSON.parse(new TextDecoder().decode(catalog));
      opened = token;
      try {localStorage.setItem(saveAs, token);} catch {}
      window.edition = {
        target(route) {return location.pathname+location.search+'#'+(route?route+'&':'')+'k='+token;},
        async picture(id,dir=bookPath) {
          const data = await fetchFile(id,key,dir);
          return URL.createObjectURL(new Blob([data],{type:'image/webp'}));
        }
      };
      loadApp();
    } catch(error) {
      working = false;
      if (error.name === 'OperationError') {
        showForm('这条链接无法打开本册教材，请重新粘贴完整链接。');
      } else {
        failNetwork();
      }
    }
  }
  window.addEventListener('hashchange',()=>{
    if (!opened) openBook();
    else if(linkKey(location.hash) && linkKey(location.hash)!==opened) location.reload();
  });
  openBook();
})();

'use strict';
(() => {
  const saveAs = 'shiti-pep6-book-access-v1';
  const gate = document.querySelector('#opening');
  const note = document.querySelector('#open-note');
  const form = document.querySelector('#open-form');
  const input = document.querySelector('#book-link');
  const retry = document.querySelector('#retry');
  const encoder = new TextEncoder();
  const valid = s => /^[\w-]{22}$/.test(s || '');
  const linkKey = hash => new URLSearchParams(hash.slice(1)).get('k');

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
    let hash = '';
    try { hash = new URL(input.value.trim()).hash; } catch {}
    if (!valid(linkKey(hash))) {
      showForm('链接不完整，请复制包含 # 后面内容的完整网址。');
      return;
    }
    history.replaceState(null,'',location.pathname + hash);
    input.value = '';
    openBook();
  };
  const pause = ms => new Promise(resolve=>setTimeout(resolve,ms));
  async function getBytes(id){
    const path = 'assets/' + id + '.bin' + (id==='catalog'?'?v=2.0':'');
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
  async function fetchFile(id,key){
    const data = await getBytes(id);
    return crypto.subtle.decrypt({name:'AES-GCM', iv:data.subarray(0,12),
      additionalData:encoder.encode(id)}, key, data.subarray(12));
  }
  function loadApp(attempt=0){
    const script = document.createElement('script');
    script.src = 'app.js?v=2.0' + (attempt?'&retry='+attempt:'');
    script.onerror = () => {
      script.remove();
      if (attempt<2) setTimeout(()=>loadApp(attempt+1),750);
      else failNetwork();
    };
    script.onload = () => {
      if (!document.querySelector('#stage .question, .review-layout, .bookview')) {
        failNetwork();
        return;
      }
      document.body.classList.remove('opening');
      gate.remove();
    };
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
      const catalog = await fetchFile('catalog',key);
      window.BOOK = JSON.parse(new TextDecoder().decode(catalog));
      opened = token;
      try {localStorage.setItem(saveAs, token);} catch {}
      window.edition = {
        target(route) {return location.pathname+location.search+'#'+(route?route+'&':'')+'k='+token;},
        async picture(id) {
          const data = await fetchFile(id,key);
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

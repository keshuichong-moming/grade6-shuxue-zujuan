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
  const isExamples = () => location.hash.split('&')[0] === '#examples';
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
  async function fetchFile(id, key){
    const path = 'assets/' + id + '.bin';
    const response = await fetch(path, {credentials:'omit'});
    if (!response.ok) throw new Error('教材加载失败');
    const data = new Uint8Array(await response.arrayBuffer());
    return crypto.subtle.decrypt({name:'AES-GCM', iv:data.subarray(0,12),
      additionalData:encoder.encode(id)}, key, data.subarray(12));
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
        isExamples,
        target(ex) {return location.pathname + location.search + (ex?'#examples&k=':'#k=') + token;},
        async picture(id) {
          const data = await fetchFile(id,key);
          return URL.createObjectURL(new Blob([data],{type:'image/webp'}));
        }
      };
      const script = document.createElement('script');
      script.src = 'app.js?v=1.2.1';
      script.onerror = failNetwork;
      script.onload = () => {
        document.body.classList.remove('opening');
        gate.remove();
      };
      document.head.appendChild(script);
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

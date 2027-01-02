// The standalone editor never loads this file. This bridge accepts constant actions only.
(() => {
  const hosts = ['ddirori.com', 'www.ddirori.com'];
  const paths = {
    '/program/':'view', '/program.html':'view', '/program/index.html':'view',
    '/program/excel/':'guide', '/program-excel.html':'guide', '/program/excel/index.html':'guide',
    '/program/editor/':'editor', '/program/editor/index.html':'editor'
  };
  const page = paths[location.pathname];
  const preference = 'ddirori-program-optout';
  const toggle = document.querySelector('[data-program-preference]');
  const restricted = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const url = new URL(location.href);
  try {
    if (toggle) {
      const show = () => {
        const disabled = restricted || localStorage.getItem(preference)==='1';
        toggle.textContent = disabled ? '프로그램 사용 통계 켜기' : '프로그램 사용 통계 끄기';
        toggle.disabled = restricted;
        toggle.nextElementSibling.textContent = restricted ? '브라우저의 추적 방지 설정에 따라 꺼져 있습니다.' :
          '현재 ' + (disabled ? '꺼짐' : '켜짐') + ' · 이 브라우저에서 적용됩니다.';
      };
      show();
      toggle.hidden = false;
      toggle.onclick = () => {
        if (localStorage.getItem(preference)==='1') localStorage.removeItem(preference);
        else localStorage.setItem(preference,'1');
        show();
      };
    }
    if (!page || !hosts.includes(location.hostname) || location.protocol!=='https:' || window.top!==window) return;
    const params = url.searchParams;
    const qa = 'ddirori-analytics-qa';
    if (params.get('qa')==='1' || params.get('utm_medium')==='qa' || params.get('utm_source')==='codex_setup')
      sessionStorage.setItem(qa,'1');
    else if (params.get('qa')==='0') sessionStorage.removeItem(qa);
    if (restricted || sessionStorage.getItem(qa)==='1' || localStorage.getItem(preference)==='1') return;
  } catch { return; }

  const editor = ['editor','demo','xlsx','paste','input_error','pdf_error','ready','reorder','download','reexport','demo_download'];
  const links = ['open','try','sample_pdf','sample_excel','copy_table','guide_link','turn'];
  const frame = document.createElement('iframe');
  frame.title = '프로그램 사용 통계';
  frame.tabIndex = -1;
  frame.style.cssText='position:fixed;bottom:0;right:0;width:1px;height:1px;border:none;opacity:0;pointer-events:none';
  frame.setAttribute('aria-hidden','true');
  frame.referrerPolicy = 'no-referrer';
  frame.src = '/program/usage.html';
  let ready = false;
  let disabled = false;
  const pending = [];
  const send = action => {
    if (disabled) return;
    if (!ready) {
      if (pending.length < 40) pending.push(action);
      return;
    }
    frame.contentWindow?.postMessage({page,action},location.origin);
  };
  const stop = () => { disabled=true; pending.length=0; frame.remove(); };
  window.addEventListener('storage', e=>{ if(e.key===preference && e.newValue==='1') stop(); });
  window.addEventListener('message', e=>{
    if (e.source!==frame.contentWindow || e.origin!==location.origin || e.data!=='program-listening' || ready) return;
    ready=true;
    pending.splice(0).forEach(send);
  });
  if (page==='editor') {
    window.addEventListener('program-action', e=>{ if (editor.includes(e.detail)) send(e.detail); });
  } else {
    send(page);
    document.addEventListener('click', e=>{
      const action = e.target.closest?.('[data-program-event]')?.dataset.programEvent;
      if (links.includes(action)) send(action);
    });
    window.addEventListener('program-action', e=>{ if (links.includes(e.detail)) send(e.detail); });
  }

  // Never forward raw search terms, campaign text, URLs, referrers or file names.
  const ref = document.referrer ? new URL(document.referrer) : null;
  const domain = ref?.hostname || '';
  const matches = site => domain===site || domain.endsWith('.'+site);
  const ai = ['chatgpt.com','chat.openai.com','perplexity.ai','copilot.microsoft.com','gemini.google.com','claude.ai'];
  const source = (url.searchParams.get('utm_source') || '').toLowerCase();
  if (!hosts.includes(domain) || !ref.pathname.startsWith('/program/')) {
    const channel = ai.some(matches) || ai.includes(source) || source==='chatgpt' ? 'ai' :
      matches('google.com') || matches('google.co.kr') ? 'google' :
      matches('naver.com') ? 'naver' : hosts.includes(domain) ? 'site' :
      domain ? 'other' : 'direct';
    send('via_'+channel);
  }
  document.body.append(frame);
})();

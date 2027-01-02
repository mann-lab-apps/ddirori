// Keep the Google tag in an empty document. The parent supplies only allowlisted codes.
(() => {
  const id = document.currentScript.dataset.measurement;
  if (parent===window || !/^G-[A-Z0-9]+$/.test(id) || !['ddirori.com','www.ddirori.com'].includes(location.hostname)) return;
  const pages = {view:'/program/',guide:'/program/excel/',editor:'/program/editor/'};
  const actions = new Set([
    'view','guide','editor','demo','xlsx','paste','input_error','pdf_error','ready',
    'reorder','download','reexport','demo_download','open','try','sample_pdf','sample_excel',
    'copy_table','guide_link','turn','via_site','via_ai','via_google','via_naver','via_direct','via_other'
  ]);
  let path;
  const gtag = function(){window.dataLayer.push(arguments);};
  window.addEventListener('message', e=>{
    if (e.source!==parent || e.origin!==location.origin) return;
    const {page,action}=e.data ?? {};
    if (typeof page!=='string' || !Object.hasOwn(pages,page) || !actions.has(action)) return;
    if (!path) {
      path=pages[page];
      // Use only a canonical path, including for automatic page_view.
      history.replaceState(null,'',path);
      document.title = {view:'띠로리 프로그램',guide:'연주회 순서표 엑셀 양식',editor:'프로그램북 편집기'}[page];
      window.dataLayer=[];
      window.gtag=gtag;
      gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      gtag('set',{allow_google_signals:false,allow_ad_personalization_signals:false});
      gtag('js',new Date());
      gtag('config',id,{page_location:location.href,send_page_view:true,
        allow_google_signals:false,allow_ad_personalization_signals:false});
      const script=document.createElement('script');
      script.async=true;
      script.src='https://www.googletagmanager.com/gtag/js?id='+id;
      document.head.append(script);
    }
    if (path===pages[page]) gtag('event','program_'+action,{page_location:location.href,app_name:'Ddirori Program'});
  });
  parent.postMessage('program-listening',location.origin);
})();

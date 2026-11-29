// The build inlines this before download links become usable.
if (['ddirori.com', 'www.ddirori.com'].includes(location.hostname)) {
  const pending = [];
  const capture = event => {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (!(event.target instanceof Element) || pending.length >= 25) return;
    const link = event.target.closest('a[data-track-event]');
    if (!link?.closest('[data-track-early-download]')) return;
    pending.push({ href: link.href, textContent: link.textContent, dataset: { ...link.dataset } });
  };
  document.addEventListener('click', capture);
  document.addEventListener('auxclick', capture);
  window.takeEarlyDownloadClicks = () => {
    document.removeEventListener('click', capture);
    document.removeEventListener('auxclick', capture);
    delete window.takeEarlyDownloadClicks;
    return pending;
  };
}

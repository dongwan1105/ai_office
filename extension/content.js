// AI OFFICE 페이지와 확장 프로그램을 연결합니다.
document.documentElement.dataset.aiofficeExt = '1';
window.addEventListener('message', (e) => {
  if (e.source !== window || e.origin !== location.origin) return;
  const d = e.data;
  if (!d || d.type !== 'AIOFFICE_OPEN' || typeof d.url !== 'string') return;
  chrome.runtime.sendMessage({ type: 'AIOFFICE_OPEN', url: d.url }, (r) => {
    const err = chrome.runtime.lastError ? chrome.runtime.lastError.message : (r && r.error) || '';
    window.postMessage({ type: 'AIOFFICE_OPEN_RESULT', ok: !!(r && r.ok), how: r && r.how, error: err }, location.origin);
  });
});

// 분할 화면 오른쪽(짝 탭)에 대화를 엽니다. 분할 화면이 없으면 새로 만듭니다.
const NONE = -1;

async function openChat(url, srcTabId) {
  let u;
  try { u = new URL(url); } catch { throw new Error('잘못된 주소'); }
  if (u.protocol !== 'https:') throw new Error('HTTPS 주소만 열 수 있습니다');

  const src = await chrome.tabs.get(srcTabId);
  const split = src.splitViewId;

  // 1) 이미 분할 화면이면 짝 탭의 주소만 바꿉니다.
  if (typeof split === 'number' && split !== NONE) {
    const tabs = await chrome.tabs.query({ windowId: src.windowId });
    const other = tabs.find(t => t.splitViewId === split && t.id !== src.id);
    if (other) {
      await chrome.tabs.update(other.id, { url });
      return 'updated';
    }
  }

  // 2) 분할 화면이 아니면 AI OFFICE 오른쪽에 분할 탭을 만듭니다.
  try {
    await chrome.tabs.create({ url, splitWithTabId: src.id });
    return 'split';
  } catch (e) {
    // 분할 화면 API를 쓸 수 없으면 바로 옆 탭으로 엽니다.
    await chrome.tabs.create({ url, index: src.index + 1, windowId: src.windowId });
    return 'tab';
  }
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || msg.type !== 'AIOFFICE_OPEN' || !sender.tab) return;
  openChat(msg.url, sender.tab.id)
    .then(how => sendResponse({ ok: true, how }))
    .catch(e => sendResponse({ ok: false, error: String(e && e.message || e) }));
  return true;
});

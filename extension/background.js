importScripts("lib.js");

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: "bd-selection", title: "Save selection to Brain Dump", contexts: ["selection"] });
});

function flash(text, color) {
  chrome.action.setBadgeBackgroundColor({ color });
  chrome.action.setBadgeText({ text });
  setTimeout(() => chrome.action.setBadgeText({ text: "" }), 2500);
}

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== "bd-selection" || !info.selectionText) return;
  try {
    await bdAdd({ text: info.selectionText.slice(0, 3000), kind: "selection", url: tab && tab.url, title: tab && tab.title });
    flash("OK", "#3b6d11");
  } catch (e) {
    if (e.setup) chrome.runtime.openOptionsPage();
    flash("!", "#a32d2d");
  }
});

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "format-sql-selection",
    title: "Format SQL",
    contexts: ["selection"],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== "format-sql-selection" || !tab?.id) return;
  chrome.storage.local.get({ dialect: "tsql", indent: "4", uppercase: true }, (prefs) => {
    chrome.tabs.sendMessage(tab.id, {
      type: "FORMAT_SQL_SELECTION",
      selectionText: info.selectionText || "",
      prefs,
    });
  });
});

chrome.action.onClicked.addListener(async (tab) => {
  // check if we are on chessgames.com
  if (!tab.url || !tab.url.includes("chessgames.com")) {
    showAlert(tab.id, "This extension only works on chessgames.com.");
    return;
  }

  // extract the PGN
  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      const dataDiv = document.getElementById('olga-data');
      return dataDiv ? dataDiv.getAttribute('pgn') : null;
    }
  });

  const pgn = results[0]?.result;

  if (!pgn) {
    showAlert(tab.id, "Could not find a chess game on this page.");
    return;
  }

  // save the PGN to local storage
  await chrome.storage.local.set({ pendingPGN: pgn });

  // open the Lichess paste page
  chrome.tabs.create({ url: "https://lichess.org/paste" });
});

function showAlert(tabId, message) {
  chrome.scripting.executeScript({
    target: { tabId: tabId },
    func: (msg) => alert(msg),
    args: [message]
  }).catch(() => {});
}
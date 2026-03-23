document.getElementById("applyFont").addEventListener("click", async () => {
  const font = document.getElementById("fontSelect").value;

  chrome.storage.sync.set({ selectedFont: font });

  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  // chrome:// pages वर स्क्रिप्ट inject होत नाही
  if (!tab.url || tab.url.startsWith("chrome://")) {
    alert("chrome:// पेजवर फॉन्ट बदलता येत नाही.");
    return;
  }

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: applyFont,
    args: [font],
  });
});

function applyFont(font) {
  document.body.style.fontFamily = font + " !important";
}

chrome.storage.sync.get("selectedFont", (data) => {
  if (data.selectedFont) {
    document.body.style.fontFamily = data.selectedFont + " !important";
  }
});

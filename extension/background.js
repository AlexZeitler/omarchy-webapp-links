const NATIVE_HOST = "com.alexzeitler.omarchy_webapp_links";

async function openLink(url) {
  try {
    const reply = await chrome.runtime.sendNativeMessage(NATIVE_HOST, { url });
    if (reply?.opened) return;
    console.warn("Native host did not open the link:", reply?.error);
  } catch (error) {
    console.warn("Native host is not available:", error.message);
  }

  // Never lose a click: fall back to what Chrome would have done.
  await chrome.tabs.create({ url });
}

chrome.runtime.onMessage.addListener((message, sender) => {
  if (sender.id === chrome.runtime.id && typeof message?.url === "string") {
    openLink(message.url);
  }
});

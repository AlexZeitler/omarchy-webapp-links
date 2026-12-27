// Web app windows report display-mode "standalone", ordinary tabs "browser".
const webAppWindow = window.matchMedia("(display-mode: standalone)");

function findLink(event) {
  // composedPath also finds links inside open shadow roots.
  return event
    .composedPath()
    .find((node) => node instanceof HTMLAnchorElement && node.href);
}

function wantsNewTab(event, link) {
  if (event.shiftKey || event.altKey || event.metaKey) return false;
  if (event.ctrlKey) return true;

  const target = link.target || document.querySelector("base[target]")?.target;
  return target?.toLowerCase() === "_blank";
}

function isSameHost(link) {
  return (
    (link.protocol === "https:" || link.protocol === "http:") &&
    link.host === window.location.host
  );
}

function handleClick(event) {
  // Only real clicks: a page must not be able to open windows by script.
  if (!event.isTrusted || event.button !== 0 || !webAppWindow.matches) return;

  const link = findLink(event);
  if (!link || link.hasAttribute("download")) return;
  if (!wantsNewTab(event, link) || !isSameHost(link)) return;

  event.preventDefault();
  event.stopImmediatePropagation();
  chrome.runtime.sendMessage({ url: link.href });
}

// Capturing on window runs before the handlers of the page itself.
window.addEventListener("click", handleClick, true);

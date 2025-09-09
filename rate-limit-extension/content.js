// Helper to wait for the element to appear
function waitForElement(selector, timeout = 10000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      observer.disconnect();
      reject(new Error("Timeout waiting for element"));
    }, timeout);
    const observer = new MutationObserver(() => {
      const el = document.querySelector(selector);
      if (el) {
        clearTimeout(timer);
        observer.disconnect();
        resolve(el);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    // Check immediately in case it's already loaded
    const el = document.querySelector(selector);
    if (el) {
      clearTimeout(timer);
      observer.disconnect();
      resolve(el);
    }
  });
}

waitForElement('span.hljs-number').then((el) => {
  const number = el.textContent.trim();
  const targetUrl = `https://bolt.new/api/rate-limits/${number}`;
  // Open the constructed URL in a new tab
  window.open(targetUrl, '_blank');
  console.log("Opened new tab with URL:", targetUrl);
});

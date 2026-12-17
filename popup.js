const defaults = { enabled: true, foldDescription: true, foldActivity: true };
const boxes = document.querySelectorAll("input[data-key]");
chrome.storage.local.get(defaults, (v) => boxes.forEach((b) => (b.checked = v[b.dataset.key])));
boxes.forEach((b) =>
  b.addEventListener("change", () => chrome.storage.local.set({ [b.dataset.key]: b.checked })),
);

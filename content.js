// Dobra a descrição e a atividade da task, na página cheia e no drawer.
// A barra de cada bloco fica logo antes dele, e o estado mora na própria barra.

// enabled é o interruptor geral; as outras duas escolhem o bloco
let opts = { enabled: true, foldDescription: true, foldActivity: true };
let queued = false;

// O DOM do Plane é trocado a cada navegação, então a varredura roda a cada mutação.
function after(a, b) {
  return !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
}

function setFolded(bar, folded) {
  bar.dataset.folded = folded ? "1" : "0";
  bar.textContent = (folded ? "▸ " : "▾ ") + bar.dataset.label;
  bar.nextElementSibling?.toggleAttribute("data-pf-folded", folded);
}

// A chave identifica a task: se o Plane reaproveita o nó em outra task, volta a dobrar.
function ensureBar(target, label, key) {
  let bar = target.previousElementSibling;
  if (!bar?.classList.contains("pf-bar")) {
    bar = document.createElement("div");
    bar.className = "pf-bar";
    bar.dataset.label = label;
    bar.addEventListener("click", () => setFolded(bar, bar.dataset.folded !== "1"));
    target.before(bar);
    bar.dataset.key = "";
  }
  if (bar.dataset.key !== key) {
    bar.dataset.key = key;
    setFolded(bar, true);
  } else {
    // o React pode ter recriado o bloco, sem o atributo
    target.toggleAttribute("data-pf-folded", bar.dataset.folded === "1");
  }
}

function scan() {
  queued = false;
  if (!opts.enabled) return;

  const titles = [...document.querySelectorAll("#title-input")];
  if (!titles.length) return;
  const editors = [...document.querySelectorAll(".editor-container")].filter(
    (e) => !e.id.includes("add_comment"),
  );
  const heads = [...document.querySelectorAll("div")].filter(
    (d) => !d.children.length && d.textContent.trim() === "Activity",
  );

  titles.forEach((title, i) => {
    const next = titles[i + 1];
    // só vale o que vem depois deste título e antes do título da task seguinte
    const mine = (el) => after(title, el) && (!next || after(el, next));

    const editor = editors.find(mine);
    if (editor && opts.foldDescription) ensureBar(editor, "Description", editor.id);

    const head = heads.find(mine);
    const block = head?.parentElement?.parentElement;
    if (block && editor && opts.foldActivity) ensureBar(block, "Activity", editor.id);
  });
}

function schedule() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(scan);
}

function clear() {
  document.querySelectorAll(".pf-bar").forEach((b) => b.remove());
  document.querySelectorAll("[data-pf-folded]").forEach((e) => e.removeAttribute("data-pf-folded"));
}

function apply(next) {
  opts = next;
  clear();
  schedule();
}

chrome.storage.local.get(opts, apply);
chrome.storage.onChanged.addListener(() => chrome.storage.local.get(opts, apply));
new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });

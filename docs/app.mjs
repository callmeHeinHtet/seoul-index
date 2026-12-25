import { search } from "./match.mjs";

const one = selector => document.querySelector(selector);
const query = one("#query");
const results = one("#results");
const names = {
  des: "DES",
  "des-revision": "DES Revision",
  rhinoplasty: "Rhinoplasty",
  "rhinoplasty-revision": "Revision Rhinoplasty"
};

function resultCard({ guide }) {
  const card = one("#card").content.firstElementChild.cloneNode(true);
  const find = selector => card.querySelector(selector);
  const eye = guide.slug.startsWith("des");
  const revision = guide.slug.endsWith("revision");
  find(".art").classList.toggle("nose", !eye);
  find("img").src = eye ? "eye.svg" : "nose.svg";
  find(".kind").textContent = revision ? "Revision" : "First procedure";
  find("h2").textContent = guide.title;
  find("[lang=ko]").textContent = guide.ko;
  find(".source").textContent = "Listed as “" + names[guide.slug] + "” on Gangnam Beauty Guide.";
  find("a").href = "https://gangnambeautyguide.com/en/procedures/" + guide.slug + "/";
  find("a").setAttribute("aria-label", "Open guide for " + guide.title + " in a new tab");
  const copy = find(".copy-ko");
  copy.setAttribute("aria-label", "Copy Korean name for " + guide.title);
  const feedback = copy.querySelector("span");
  feedback.setAttribute("aria-live", "polite");
  let timer;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(guide.ko);
      feedback.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(find("[lang=ko]"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = "Copy manually";
    }
    clearTimeout(timer);
    timer = setTimeout(() => { feedback.textContent = "Copy"; }, 2400);
  };
  return card;
}

function render() {
  const matches = search(query.value);
  const n = matches.length;
  one("#count").textContent = !n ? "No matches" : n === 1 ? "1 guide found" : n + " guides";
  one("#clear").hidden = !query.value;
  one("#all").hidden = !query.value.trim();
  results.replaceChildren(...matches.map(resultCard));
  if (!n) {
    const hint = document.createElement("p");
    hint.className = "hint";
    hint.textContent = "This demo covers double eyelid surgery, rhinoplasty and their revisions. Try “DES” or “nose job”, or ";
    const directory = document.createElement("a");
    directory.href = "https://gangnambeautyguide.com/en/procedures/";
    directory.textContent = "browse the full directory";
    directory.target = "_blank";
    directory.rel = "noopener";
    hint.append(directory, ".");
    results.append(hint);
  }
}

function setQuery(text) {
  query.value = text;
  render();
}
query.oninput = render;
query.onfocus = () => query.select();
one("#clear").onclick = one("#all").onclick = () => { setQuery(""); query.focus(); };
document.querySelectorAll(".examples button, #compare").forEach(button => {
  button.onclick = () => {
    setQuery(button.textContent);
    if (button.id === "compare") query.scrollIntoView({block:"center"});
  };
});
one("#about").onclick = () => one("dialog").showModal();
render();

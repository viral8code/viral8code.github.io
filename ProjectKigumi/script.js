// 断片の図。もとの配列と、そこから切り出した断片の位置(始まり, 長さ, 段)
const SEQ = "ACGATTAGGCATCCGTGAATTAGGCTCAGA";
const READS = [[0, 9, 0, "hinoki"], [2, 12, 1, "keyaki"], [9, 11, 2, "sakura"], [14, 13, 0, "kuri"], [16, 14, 1, "tochi"]];
const SPARE = "ATTAGGC"; // SEQ の中に2回出てくる
const SCATTER = [[14, 78, -13], [46, 120, 9], [-24, -46, -7], [-30, 128, 16], [8, -34, 6]]; // ばらしたときの x(%), y(%), 角度

const board = document.getElementById("board");
const button = document.getElementById("toggle");

function piece(text, wood, cls) {
  const el = document.createElement("div");
  el.className = "read " + (cls || "");
  el.style.setProperty("--n", text.length);
  el.style.setProperty("--wood", `url(img/wood-${wood}.webp)`);
  el.append(...[...text].map(c => Object.assign(document.createElement("i"), { textContent: c })));
  board.append(el);
  return el;
}

READS.forEach(([a, n, row, wood], i) => {
  const s = piece(SEQ.slice(a, a + n), wood).style;
  const [x, y, r] = SCATTER[i];
  for (const [k, v] of Object.entries({ a, row, i, x: x + "%", y: y + "%", r: r + "deg", shift: -a * 37 + "px" })) s.setProperty("--" + k, v);
});
const contig = piece(SEQ, "pale", "contig");
contig.style.setProperty("--a", 0);
for (let p = SEQ.indexOf(SPARE); p >= 0; p = SEQ.indexOf(SPARE, p + 1))
  for (let k = 0; k < SPARE.length; k++) contig.children[p + k].className = "two";
piece(SPARE, "hinoki", "spare");

function scatter(on) {
  board.classList.toggle("scattered", on);
  button.textContent = on ? "組む" : "ばらす";
}
button.hidden = false;
button.addEventListener("click", () => scatter(!board.classList.contains("scattered")));

// 画面に入ったら一度だけ組み上げる。動きを減らす設定のときは、組んだ状態のまま
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  scatter(true);
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { io.disconnect(); setTimeout(() => scatter(false), 700); }
  }, { threshold: 0.6 });
  io.observe(board);
}

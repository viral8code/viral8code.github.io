// コマンドの横に「コピー」を付ける
for (const box of document.querySelectorAll(".cmd")) {
  const b = Object.assign(document.createElement("button"), { type: "button", textContent: "コピー" });
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(box.querySelector("code").innerText.trim());
      b.textContent = "コピー済み";
    } catch {
      getSelection().selectAllChildren(box.querySelector("code"));
      b.textContent = "選びました";
    }
    setTimeout(() => { b.textContent = "コピー"; }, 1800);
  });
  box.append(b);
}
// LinuxやMacで開いた人には、はじめからそちらの手順を見せる
if (/Linux|Macintosh/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent) && !navigator.maxTouchPoints) document.getElementById("os-lin").checked = true;

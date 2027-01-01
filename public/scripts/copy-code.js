(() => {
  // Keep native text selection available in unsupported or insecure contexts.
  if (typeof navigator.clipboard?.writeText !== "function") return;

  for (const example of document.querySelectorAll(".code-example")) {
    const code = example.querySelector("pre > code");
    const button = example.querySelector(".copy-code");
    const status = example.querySelector(".copy-status");
    if (!code || !button || !status) continue;

    let reset;
    button.addEventListener("click", async () => {
      if (button.getAttribute("aria-busy") === "true") return;
      clearTimeout(reset);
      status.textContent = "";
      button.setAttribute("aria-busy", "true");
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent = "Copied!";
      } catch {
        status.textContent = "Copy failed. Select the code manually.";
      } finally {
        button.removeAttribute("aria-busy");
        reset = setTimeout(() => { status.textContent = ""; }, 4000);
      }
    });
    button.hidden = false;
  }
})();

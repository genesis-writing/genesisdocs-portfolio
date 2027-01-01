// Add a toolbar to actual Markdown code blocks, and load the enhancement
// once per document only when at least one non-empty block exists.
export default function copyCode() {
  let blocks = 0;

  return {
    name: "genesisdocs-copy-code",

    code(node, ctx) {
      if (!node.value.trim()) return;
      blocks += 1;

      // Language labels may come from authored Markdown; allow plain identifiers only.
      const language = /^[\w+-]+$/.test(node.lang ?? "") ? node.lang : "Code";
      ctx.insertBefore(node, {
        type: "html",
        value: `<div class="code-example"><div class="code-toolbar"><span class="code-language">${language}</span><button class="copy-code" type="button" aria-label="Copy code block ${blocks}" hidden>Copy code</button><span class="copy-status" role="status"></span></div>`,
      });
      ctx.insertAfter(node, { type: "html", value: "</div>" });
    },

    after(root, ctx) {
      if (blocks) {
        ctx.appendChild(root, {
          type: "html",
          value: '<script src="/scripts/copy-code.js" defer></script>',
        });
      }
    },
  };
}

const calloutTypes = {
  note: {
    label: "Note",
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 11v5M12 8h.01"/>',
  },
  tip: {
    label: "Tip",
    icon: '<path d="M9 18h6M10 22h4M9 15c0-2-3-3-3-7a6 6 0 0 1 12 0c0 4-3 5-3 7z"/>',
  },
  important: {
    label: "Important",
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 7v6M12 17h.01"/>',
  },
  caution: {
    label: "Caution",
    icon: '<path d="M12 3 2 21h20L12 3zM12 9v5M12 17h.01"/>',
  },
  warning: {
    label: "Warning",
    icon: '<path d="M8 2h8l6 6v8l-6 6H8l-6-6V8zM12 7v6M12 17h.01"/>',
  },
};

export default function callouts() {
  return {
    name: "genesisdocs-callouts",

    containerDirective(node, ctx) {
      if (!Object.hasOwn(calloutTypes, node.name)) {
        throw new Error(
          `Unsupported Markdown directive: ${node.name}`
        );
      }

      const type = node.name;
      const { label, icon } = calloutTypes[type];

      const svg = `<svg class="callout-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icon}</svg>`;

      ctx.replaceNode(node, [
        {
          type: "html",
          value: `<aside class="callout callout-${type}" aria-label="${label}"><p class="callout-title">${svg}<span>${label}</span></p>`,
        },
        ...node.children,
        {
          type: "html",
          value: "</aside>",
        },
      ]);
    },
  };
}

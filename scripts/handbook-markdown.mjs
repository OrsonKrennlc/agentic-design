// Normalize the published Markdown while keeping the source readable on GitHub.
export function remarkHandbook({ base }) {
  return (tree) => {
    const titleIndex = tree.children.findIndex((node) => node.type === 'heading' && node.depth === 1);
    if (titleIndex >= 0) tree.children.splice(titleIndex, 1);

    function visit(node) {
      if (node.type === 'heading') {
        const last = node.children.at(-1);
        const anchor = last?.type === 'text' && last.value.match(/\s+\{#([a-z0-9-]+)\}$/);
        if (anchor) {
          last.value = last.value.slice(0, anchor.index);
          node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id: anchor[1] } };
        }
      }
      if (node.type === 'link' || node.type === 'definition') {
        if (node.url.startsWith('/') && !node.url.startsWith('//') && !node.url.startsWith(base + '/')) {
          node.url = base + node.url;
        }
      }
      for (const child of node.children ?? []) visit(child);
    }

    visit(tree);
  };
}

export function rehypeHandbookTables() {
  return (tree) => {
    function wrap(node) {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type !== 'element' || child.tagName !== 'table') {
          wrap(child);
          return child;
        }
        child.properties.className = ['navy-table'];
        return {
          type: 'element',
          tagName: 'div',
          properties: { className: ['navy-table-wrap'], tabIndex: 0, role: 'region', ariaLabel: '表格' },
          children: [child],
        };
      });
    }

    wrap(tree);
  };
}

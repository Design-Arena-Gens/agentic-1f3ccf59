import type { useDesignStore } from '@/hooks/useDesignStore';
import type { DesignNode } from '@/hooks/useDesignStore';

function nodeToTailwind(node: DesignNode): string {
  if (node.type === 'text') {
    return `<p class="text-white text-[${node.fontSize ?? 16}px]">${node.text ?? ''}</p>`;
  }
  const radius = node.radius ? ` rounded-[${node.radius}px]` : '';
  const bg = node.fill ? ` bg-[${node.fill}]` : '';
  const size = ` w-[${node.width ?? 100}px] h-[${node.height ?? 100}px]`;
  return `<div class="${bg}${radius}${size}"></div>`;
}

export function designToHtml(nodes: DesignNode[]): string {
  const inner = nodes.filter(n => n.type !== 'frame').map(nodeToTailwind).join('\n    ');
  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-[#111] min-h-screen p-6">
  <div class="flex flex-col gap-3">\n    ${inner}\n  </div>
</body>
</html>`;
}

export function designToCode(nodes: DesignNode[]): string {
  const inner = nodes.filter(n => n.type !== 'frame').map(nodeToTailwind).join('\n        ');
  return `import React from 'react';

export default function Design() {
  return (
    <div className="min-h-screen bg-[#111] p-6">
      <div className="flex flex-col gap-3" dangerouslySetInnerHTML={{__html: ` + "`" + inner.replace(/`/g, '\\`') + "`" + `}} />
    </div>
  );
}`;
}

export function designToVue(nodes: DesignNode[]): string {
  const inner = nodes.filter(n => n.type !== 'frame').map(nodeToTailwind).join('\n        ');
  return `<template>
  <div class="min-h-screen bg-[#111] p-6">
    <div class="flex flex-col gap-3" v-html="inner"></div>
  </div>
</template>

<script setup lang="ts">
const inner = ` + "`" + inner.replace(/`/g, '\\`') + "`" + `
</script>`;
}

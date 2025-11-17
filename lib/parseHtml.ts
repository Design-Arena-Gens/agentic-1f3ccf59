import type { DesignNode } from '@/hooks/useDesignStore';

export function htmlToDesign(html: string): DesignNode[] {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const nodes: DesignNode[] = [];
    // Look for simple divs/p with Tailwind width/height or text
    doc.querySelectorAll('p').forEach(p => {
      nodes.push({ id: crypto.randomUUID(), type: 'text', text: p.textContent ?? 'Text', x: 40, y: 40, fontSize: 18, fill: '#ffffff' });
    });
    doc.querySelectorAll('div').forEach(div => {
      const style = div.getAttribute('class') || '';
      const wMatch = style.match(/w-\[([0-9.]+)px\]/);
      const hMatch = style.match(/h-\[([0-9.]+)px\]/);
      const bgMatch = style.match(/bg-\[([^\]]+)\]/);
      nodes.push({ id: crypto.randomUUID(), type: 'rect', x: 60, y: 60, width: wMatch ? parseFloat(wMatch[1]) : 120, height: hMatch ? parseFloat(hMatch[1]) : 80, fill: bgMatch ? bgMatch[1] : '#2dd4bf' });
    });
    if (!nodes.length) return [];
    const frame: DesignNode = { id: crypto.randomUUID(), type: 'frame', name: 'Frame', x: 0, y: 0, width: 800, height: 600, fill: '#111', autolayout: { direction: 'column', gap: 12, padding: 16, align: 'start' } };
    return [frame, ...nodes];
  } catch {
    return [];
  }
}

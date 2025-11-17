"use client";

import { useDesignStore } from '@/hooks/useDesignStore';

export function LayersPanel() {
  const { nodes, selectedId, setSelected } = useDesignStore();
  const visible = nodes;
  return (
    <div className="flex-1 overflow-auto">
      <div className="text-xs uppercase text-neutral-400 mb-2">Layers</div>
      <ul className="space-y-1">
        {visible.map(n => (
          <li key={n.id}>
            <button
              className={`w-full text-left px-2 py-1 rounded border ${selectedId===n.id? 'border-vscodeAccent bg-neutral-800':'border-transparent hover:bg-neutral-800'}`}
              onClick={() => setSelected(n.id)}
            >
              {n.type} {n.name ? `? ${n.name}` : ''}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

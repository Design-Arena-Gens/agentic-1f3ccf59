"use client";

import { useDesignStore } from '@/hooks/useDesignStore';

const components = [
  { key: 'Button/Primary', preview: 'Button', color: '#0ea5e9' },
  { key: 'Card/Basic', preview: 'Card', color: '#22c55e' },
  { key: 'Navbar/Simple', preview: 'Navbar', color: '#a78bfa' },
];

export function ComponentLibrary() {
  const { addComponent } = useDesignStore();
  return (
    <div>
      <div className="text-xs uppercase text-neutral-400 mb-2">Components</div>
      <div className="grid grid-cols-2 gap-2">
        {components.map(c => (
          <button key={c.key} className="vscode-frame h-16 flex items-center justify-center text-sm hover:bg-neutral-800" onClick={() => addComponent(c.key)}>
            <div style={{ background: c.color }} className="w-10 h-10 rounded mr-2" />
            {c.preview}
          </button>
        ))}
      </div>
    </div>
  );
}

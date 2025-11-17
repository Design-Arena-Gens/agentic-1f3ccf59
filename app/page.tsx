"use client";

import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { Toolbar } from '@/components/Toolbar';
import { LayersPanel } from '@/components/LayersPanel';
import { ComponentLibrary } from '@/components/ComponentLibrary';
import { useDesignStore } from '@/hooks/useDesignStore';
import { ExportModal } from '@/components/ExportModal';

const CanvasEditor = dynamic(() => import('@/components/CanvasEditor'), { ssr: false });
const CodeEditor = dynamic(() => import('@/components/CodeEditor'), { ssr: false });

export default function HomePage() {
  const { initialize } = useDesignStore();
  useEffect(() => { initialize(); }, [initialize]);

  return (
    <main className="h-screen w-screen grid grid-rows-[auto,1fr]">
      <div className="flex items-center justify-between px-3 py-2 border-b border-vscodeBorder bg-vscodePanel">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">Open Design IDE</span>
          <span className="text-xs text-neutral-400">Canvas ? Code</span>
        </div>
        <Toolbar />
      </div>

      <div className="grid grid-cols-[280px_1fr_1fr] gap-2 p-2 h-full">
        <div className="vscode-frame p-2 flex flex-col gap-2">
          <ComponentLibrary />
          <LayersPanel />
        </div>

        <div className="vscode-frame p-1"><CanvasEditor /></div>
        <div className="vscode-frame p-1"><CodeEditor /></div>
      </div>
      <ExportModal />
    </main>
  );
}

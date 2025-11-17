"use client";

import { RectangleHorizontal, Circle, Type, Download, RefreshCw, Ungroup, LayoutList } from 'lucide-react';
import { useDesignStore } from '@/hooks/useDesignStore';

export function Toolbar() {
  const { addRect, addEllipse, addText, clear, toggleAutoLayout, exportOpen, syncFromCode } = useDesignStore();

  return (
    <div className="flex items-center gap-2">
      <button className="toolbar-btn" onClick={() => addRect()}><RectangleHorizontal size={16}/>Rect</button>
      <button className="toolbar-btn" onClick={() => addEllipse()}><Circle size={16}/>Ellipse</button>
      <button className="toolbar-btn" onClick={() => addText()}><Type size={16}/>Text</button>
      <button className="toolbar-btn" onClick={() => toggleAutoLayout()}><LayoutList size={16}/>Auto-layout</button>
      <button className="toolbar-btn" onClick={() => syncFromCode()}><RefreshCw size={16}/>Sync</button>
      <button className="toolbar-btn" onClick={() => exportOpen()}><Download size={16}/>Export</button>
      <button className="toolbar-btn" onClick={() => clear()}><Ungroup size={16}/>Clear</button>
    </div>
  );
}

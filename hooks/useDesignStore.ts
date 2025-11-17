"use client";

import { create } from 'zustand';
import type { FabricObject, FabricText, FabricCanvas } from '@/lib/types';
import { designToCode, designToVue, designToHtml } from '@/lib/generateCode';
import { htmlToDesign } from '@/lib/parseHtml';

export type DesignNode = {
  id: string;
  type: 'frame' | 'rect' | 'ellipse' | 'text' | 'component';
  name?: string;
  children?: DesignNode[];
  x?: number; y?: number; width?: number; height?: number; rotation?: number;
  fill?: string; stroke?: string; radius?: number;
  text?: string; fontSize?: number; fontWeight?: number;
  autolayout?: { direction: 'row' | 'column'; gap: number; padding: number; align: 'start' | 'center' | 'end'; } | null;
  componentKey?: string;
};

export type DesignState = {
  nodes: DesignNode[];
  selectedId: string | null;
  code: string;
  codeLang: 'react' | 'vue' | 'html';
  showExport: boolean;
  canvas?: FabricCanvas;

  initialize: () => void;
  setCanvas: (c: FabricCanvas) => void;
  setSelected: (id: string | null) => void;
  addRect: () => void;
  addEllipse: () => void;
  addText: () => void;
  addComponent: (key: string) => void;
  clear: () => void;
  updateFromCanvas: (objects: FabricObject[]) => void;
  updateCode: () => void;
  setCode: (code: string) => void;
  setLang: (lang: 'react' | 'vue' | 'html') => void;
  toggleAutoLayout: () => void;
  exportOpen: () => void;
  exportClose: () => void;
  syncFromCode: () => void;
};

function randomId() { return Math.random().toString(36).slice(2, 9); }

export const useDesignStore = create<DesignState>((set, get) => ({
  nodes: [],
  selectedId: null,
  code: '',
  codeLang: 'react',
  showExport: false,

  initialize: () => {
    const frame: DesignNode = { id: randomId(), type: 'frame', name: 'Frame', x: 0, y: 0, width: 800, height: 600, fill: '#111', autolayout: { direction: 'column', gap: 12, padding: 16, align: 'start' } };
    set({ nodes: [frame] });
  },

  setCanvas: (c) => set({ canvas: c }),
  setSelected: (id) => set({ selectedId: id }),

  addRect: () => {
    const nodes = [...get().nodes];
    const rect: DesignNode = { id: randomId(), type: 'rect', name: 'Rectangle', width: 160, height: 100, x: 40, y: 40, fill: '#2dd4bf', radius: 8 };
    nodes.push(rect);
    set({ nodes });
    get().updateCode();
  },
  addEllipse: () => {
    const nodes = [...get().nodes];
    const ell: DesignNode = { id: randomId(), type: 'ellipse', name: 'Ellipse', width: 120, height: 120, x: 100, y: 100, fill: '#f472b6' };
    nodes.push(ell);
    set({ nodes });
    get().updateCode();
  },
  addText: () => {
    const nodes = [...get().nodes];
    const txt: DesignNode = { id: randomId(), type: 'text', name: 'Text', x: 80, y: 80, text: 'Text', fontSize: 18, fontWeight: 600, fill: '#ffffff' };
    nodes.push(txt);
    set({ nodes });
    get().updateCode();
  },
  addComponent: (key) => {
    const nodes = [...get().nodes];
    const comp: DesignNode = { id: randomId(), type: 'component', name: key, x: 60, y: 60, width: 260, height: 160, componentKey: key };
    nodes.push(comp);
    set({ nodes });
    get().updateCode();
  },
  clear: () => set({ nodes: [] }),

  updateFromCanvas: (objects) => {
    // Minimal mapping from canvas objects back to nodes (subset only)
    const nodes: DesignNode[] = objects.map((o) => {
      const base = { id: (o as any).id ?? randomId(), x: o.left ?? 0, y: o.top ?? 0, width: o.width ?? 100, height: o.height ?? 100, rotation: o.angle ?? 0 } as Partial<DesignNode>;
      if ((o as any).type === 'textbox' || (o as any).type === 'text') {
        return { ...base, id: (base.id as string), type: 'text', text: (o as any).text, fontSize: (o as any).fontSize, fill: (o as any).fill } as DesignNode;
      }
      if ((o as any).rx || (o as any).ry) {
        return { ...base, id: (base.id as string), type: 'ellipse', fill: (o as any).fill } as DesignNode;
      }
      return { ...base, id: (base.id as string), type: 'rect', fill: (o as any).fill, radius: (o as any).rx || 0 } as DesignNode;
    });
    set({ nodes });
    get().updateCode();
  },

  updateCode: () => {
    const { nodes, codeLang } = get();
    if (codeLang === 'react') set({ code: designToCode(nodes) });
    if (codeLang === 'vue') set({ code: designToVue(nodes) });
    if (codeLang === 'html') set({ code: designToHtml(nodes) });
  },
  setCode: (code) => set({ code }),
  setLang: (lang) => { set({ codeLang: lang }); get().updateCode(); },

  toggleAutoLayout: () => {
    const nodes = [...get().nodes];
    if (!nodes.length) return;
    const frame = nodes[0];
    if (frame && frame.type === 'frame') {
      frame.autolayout = frame.autolayout ? null : { direction: 'column', gap: 12, padding: 16, align: 'start' };
      set({ nodes });
      get().updateCode();
    }
  },

  exportOpen: () => set({ showExport: true }),
  exportClose: () => set({ showExport: false }),

  syncFromCode: () => {
    const { code } = get();
    const nodes = htmlToDesign(code);
    if (nodes && nodes.length) set({ nodes });
  },
}));

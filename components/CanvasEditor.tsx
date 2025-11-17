"use client";

import { useEffect, useRef } from 'react';
import { fabric } from 'fabric';
import { useDesignStore } from '@/hooks/useDesignStore';

export default function CanvasEditor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { updateFromCanvas, setCanvas } = useDesignStore();

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = new fabric.Canvas(canvasRef.current, { backgroundColor: '#111', preserveObjectStacking: true });
    setCanvas(canvas as any);

    const resize = () => {
      const el = canvasRef.current?.parentElement;
      if (!el) return;
      canvas.setWidth(el.clientWidth - 4);
      canvas.setHeight(el.clientHeight - 4);
      canvas.renderAll();
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvasRef.current?.parentElement) ro.observe(canvasRef.current.parentElement);

    const onChange = () => {
      updateFromCanvas(canvas.getObjects() as any);
    };
    canvas.on('object:modified', onChange);
    canvas.on('object:added', onChange);
    canvas.on('object:removed', onChange);

    return () => {
      canvas.dispose();
      ro.disconnect();
    };
  }, [setCanvas, updateFromCanvas]);

  // expose simple add operations via store commands mapping to fabric (optional enhancement could listen to store)
  const { nodes } = useDesignStore();
  useEffect(() => {
    // naive sync: rebuild canvas from nodes (except frame)
    const c = (useDesignStore.getState().canvas as any) as fabric.Canvas | undefined;
    if (!c) return;
    c.off('object:added');
    c.clear();
    c.setBackgroundColor('#111', () => {});
    nodes.filter(n => n.type !== 'frame').forEach(n => {
      if (n.type === 'text') {
        const t = new fabric.Textbox(n.text || 'Text', { left: n.x, top: n.y, fontSize: n.fontSize || 18, fill: n.fill || '#fff' });
        (t as any).id = n.id; c.add(t);
      } else if (n.type === 'ellipse') {
        const e = new fabric.Ellipse({ left: n.x, top: n.y, rx: (n.width || 120)/2, ry: (n.height || 120)/2, fill: n.fill || '#f472b6' });
        (e as any).id = n.id; c.add(e);
      } else { // rect or component as rect for now
        const r = new fabric.Rect({ left: n.x, top: n.y, width: n.width || 160, height: n.height || 100, rx: n.radius || 8, ry: n.radius || 8, fill: n.fill || (n.type === 'component' ? '#0ea5e9' : '#2dd4bf') });
        (r as any).id = n.id; c.add(r);
      }
    });
    c.renderAll();
    const onAdded = () => useDesignStore.getState().updateFromCanvas(c.getObjects() as any);
    c.on('object:added', onAdded);
  }, [nodes]);

  return (
    <div className="w-full h-full">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}

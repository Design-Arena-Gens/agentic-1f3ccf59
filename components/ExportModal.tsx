"use client";

import { useDesignStore } from '@/hooks/useDesignStore';

export function ExportModal() {
  const { showExport, exportClose, codeLang, setLang, code, updateCode } = useDesignStore();
  if (!showExport) return null;
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="vscode-frame bg-vscodePanel max-w-3xl w-full p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="font-semibold">Export</div>
          <button className="btn" onClick={exportClose}>Close</button>
        </div>
        <div className="mb-3">
          <select className="bg-transparent text-sm border border-vscodeBorder rounded px-2 py-1" value={codeLang} onChange={e => { setLang(e.target.value as any); updateCode(); }}>
            <option value="react">React</option>
            <option value="vue">Vue</option>
            <option value="html">HTML</option>
          </select>
        </div>
        <textarea className="w-full h-96 bg-neutral-900 border border-vscodeBorder rounded p-2 font-mono text-xs" readOnly value={code} />
      </div>
    </div>
  );
}

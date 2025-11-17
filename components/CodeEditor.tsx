"use client";

import Editor from '@monaco-editor/react';
import { useDesignStore } from '@/hooks/useDesignStore';
import { useEffect, useRef } from 'react';

export default function CodeEditor() {
  const { code, setCode, codeLang, setLang, updateCode } = useDesignStore();
  const debounceRef = useRef<any>(null);

  useEffect(() => { updateCode(); }, [codeLang]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 p-1 border-b border-vscodeBorder bg-vscodePanel">
        <select className="bg-transparent text-sm border border-vscodeBorder rounded px-2 py-1" value={codeLang} onChange={e => setLang(e.target.value as any)}>
          <option value="react">React</option>
          <option value="vue">Vue</option>
          <option value="html">HTML</option>
        </select>
      </div>
      <div className="flex-1">
        <Editor
          height="100%"
          theme="vs-dark"
          defaultLanguage={codeLang === 'react' ? 'typescript' : codeLang}
          value={code}
          options={{ minimap: { enabled: false }, fontSize: 13 }}
          onChange={(v) => {
            if (!v) return;
            setCode(v);
            clearTimeout(debounceRef.current);
            debounceRef.current = setTimeout(() => {
              // no-op; syncing initiated from toolbar button to avoid aggressive churn
            }, 500);
          }}
        />
      </div>
    </div>
  );
}

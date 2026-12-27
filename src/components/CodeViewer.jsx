import { useState } from 'react';
import { FaCheck, FaCopy } from 'react-icons/fa6';

const CodeViewer = ({ codeText, language = 'Python / Selenium' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-red-400/20 bg-[#0b0809] shadow-inner">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#161113] border-b border-red-400/15">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-stone-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-stone-600" />
          </div>
          <span className="ml-2 text-[11px] font-mono text-stone-400">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-red-400/20 bg-[#0d0a0b] px-2 py-1 text-[11px] font-medium text-stone-300 hover:border-red-400/50 hover:text-white transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <FaCheck className="w-3 h-3 text-red-400" />
              Copied
            </>
          ) : (
            <>
              <FaCopy className="w-3 h-3" />
              Copy
            </>
          )}
        </button>
      </div>

      {/* Code Body */}
      <pre className="p-4 overflow-x-auto text-xs leading-relaxed font-mono text-stone-200 max-h-72">
        <code>{codeText}</code>
      </pre>
    </div>
  );
};

export default CodeViewer;

import { useState } from 'react';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function CodeBlock({ code }) {
  const [status, setStatus] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('Copied to clipboard.');
    } catch {
      setStatus('Could not access the clipboard. Select and copy the snippet manually.');
    }
  };

  return (
    <div>
      <div className="relative group">
        <div className="code-block">
          <pre className="text-gray-900 whitespace-pre-wrap break-all pr-10"><code>{code}</code></pre>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="absolute top-2 right-2 p-2 bg-white border border-gray-300 rounded hover:border-black focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors"
          aria-label="Copy to clipboard"
        >
          {status.startsWith('Copied') ? <FiCheck className="w-4 h-4" /> : <FiCopy className="w-4 h-4" />}
        </button>
      </div>
      <p className="text-xs text-gray-600" role="status">{status}</p>
    </div>
  );
}

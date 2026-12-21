import { useState, type ReactNode } from 'react';

interface ResultCardProps {
  label: string;
  title: string;
  copyText: string;
  className?: string;
  onCopyError: (message: string) => void;
  children: ReactNode;
}

/** Output card for Header, Payload, or Signature with copy feedback. */
export function ResultCard({
  label,
  title,
  copyText,
  className = '',
  onCopyError,
  children,
}: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      onCopyError('Clipboard access denied or failed.');
    }
  };

  return (
    <article className={`ResultCard ${className}`.trim()}>
      <header className="CardHeader">
        <div>
          <span className="CardLabel">{label}</span>
          <h2>{title}</h2>
        </div>
        <button
          className="CopyBtn"
          type="button"
          onClick={handleCopy}
          style={copied ? { color: 'var(--accent)' } : undefined}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </header>
      <div className="JsonOutput" aria-live="polite">
        {children}
      </div>
    </article>
  );
}

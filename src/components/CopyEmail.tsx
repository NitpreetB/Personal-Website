import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { site } from '@/data/site';

/** Copies the email address and confirms with a checkmark for 2s. */
export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email);
          setCopied(true);
        } catch {
          window.location.href = `mailto:${site.email}`;
        }
      }}
      className="inline-flex items-center gap-2 font-sans text-sm text-muted transition-colors duration-200 hover:text-foreground active:scale-[0.97]"
      aria-live="polite"
    >
      <span className="relative h-4 w-4">
        <Copy
          className={`absolute inset-0 h-4 w-4 transition-all duration-200 ${copied ? 'scale-50 opacity-0' : 'opacity-100'}`}
        />
        <Check
          className={`absolute inset-0 h-4 w-4 text-accent transition-all duration-200 ${copied ? 'opacity-100' : 'scale-50 opacity-0'}`}
        />
      </span>
      {copied ? 'Copied' : 'Copy email'}
    </button>
  );
}

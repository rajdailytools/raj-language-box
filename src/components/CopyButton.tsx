import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
}

export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied',
  disabled = false,
  size = 'md',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text || disabled) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const sizeClass =
    size === 'sm' ? 'h-8 px-3 text-xs rounded-lg' : 'h-10 px-4 text-sm rounded-xl';

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={disabled || !text}
      className={`inline-flex items-center gap-2 font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${sizeClass} ${
        copied
          ? 'bg-[#0D9488] text-white border-[#0D9488]'
          : 'bg-white dark:bg-[#081B25] text-[#102A43] dark:text-slate-100 border-[#102A43]/15 dark:border-white/15 hover:border-[#0D9488] hover:text-[#0D9488] dark:hover:text-[#14B8A6]'
      }`}
    >
      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

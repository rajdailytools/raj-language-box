import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  size?: 'sm' | 'md';
  disabled?: boolean;
}

export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied!',
  className = '',
  size = 'sm',
  disabled = false,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text || disabled) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const sizeClass =
    size === 'md'
      ? 'px-3.5 py-2 text-xs rounded-xl gap-1.5'
      : 'px-3 py-1.5 text-xs rounded-xl gap-1.5';

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={disabled || !text}
      className={`inline-flex items-center justify-center font-bold border transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${sizeClass} ${
        copied
          ? 'bg-[#800F35] text-white border-[#800F35]'
          : 'bg-white dark:bg-[#2E1823] text-[#252832] dark:text-[#FFF7E8] border-[#E7DDE0] dark:border-white/15 hover:border-[#800F35] hover:text-[#800F35] dark:hover:text-[#F2C14E]'
      } ${className}`}
    >
      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

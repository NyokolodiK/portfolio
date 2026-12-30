import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-5 right-5 z-50"
    >
      {message && (
        <div className="flex items-center gap-2 rounded-xl border border-[#00FF9D]/35 bg-[#080B14]/95 px-4 py-2.5 font-mono text-xs text-[#00FF9D] shadow-[0_12px_40px_rgba(0,0,0,0.7)] backdrop-blur-md">
          <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}

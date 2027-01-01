import type { ReactNode } from "react";

/** Frame browser sederhana untuk screenshot rasio 16:10. */
export default function BingkaiBrowser({ children }: { children: ReactNode }) {
  return (
    <div className="kartu overflow-hidden">
      <div aria-hidden className="flex h-8 items-center gap-1.5 border-b border-garis px-4">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-garis" />
        ))}
      </div>
      <div className="relative aspect-[16/10] bg-abu">{children}</div>
    </div>
  );
}

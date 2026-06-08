"use client";

import { useEffect, useState } from "react";
import { subscribeToToasts } from "@/lib/toast";

type ToastView = {
  id: string;
  title: string;
  description?: string;
  durationMs?: number;
};

export function Toaster() {
  const [toasts, setToasts] = useState<ToastView[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeToToasts((t) => {
      setToasts((prev) => [t, ...prev].slice(0, 5));

      window.setTimeout(() => {
        setToasts((prev) => prev.filter((x) => x.id !== t.id));
      }, t.durationMs ?? 4000);
    });

    return unsubscribe;
  }, []);

  return (
    <div className="fixed top-4 right-4 z-[100] flex w-[320px] flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="bg-background text-foreground border shadow-lg rounded-lg p-3"
        >
          <div className="text-sm font-semibold">{t.title}</div>
          {t.description ? (
            <div className="text-muted-foreground text-xs mt-1">{t.description}</div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

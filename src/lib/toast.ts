export type ToastPayload = {
  id?: string;
  title: string;
  description?: string;
  durationMs?: number;
};

type ToastInternal = Required<Pick<ToastPayload, "id" | "title">> &
  Pick<ToastPayload, "description" | "durationMs">;

type Listener = (toast: ToastInternal) => void;

const listeners = new Set<Listener>();

export function toast(payload: ToastPayload) {
  const t: ToastInternal = {
    id: payload.id ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: payload.title,
    description: payload.description,
    durationMs: payload.durationMs ?? 4000,
  };

  for (const l of listeners) l(t);

  return t.id;
}

export function subscribeToToasts(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

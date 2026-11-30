interface SpinnerProps {
  texto?: string;
}

// Renderizado condicional: loading — §12.1.3 + feedback visual §S10
export function Spinner({ texto = "Cargando…" }: SpinnerProps) {
  return (
    <div role="status" aria-live="polite" className="flex items-center gap-3 py-8 text-slate-600">
      <span
        aria-hidden="true"
        className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-blue-700"
      />
      <span className="text-sm">{texto}</span>
    </div>
  );
}

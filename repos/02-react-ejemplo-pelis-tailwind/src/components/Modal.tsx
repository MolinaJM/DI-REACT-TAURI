import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type Tamano = "sm" | "md" | "lg";

interface ModalProps {
  abierto: boolean;
  titulo: string;
  onCerrar: () => void;
  children: ReactNode;
  tamano?: Tamano;
}

const ANCHOS: Record<Tamano, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-2xl",
};

// Modal: overlay, children y useEffect de limpieza — §16.4 + Tailwind §S10
export function Modal({ abierto, titulo, onCerrar, children, tamano = "md" }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);

  // Cleanup: restaura el scroll del body al cerrar o desmontar
  useEffect(() => {
    if (!abierto) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [abierto]);

  // Escape (§15.5): cierra el modal; el listener se limpia al desmontar
  useEffect(() => {
    if (!abierto) return;
    function teclaEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onCerrar();
    }
    window.addEventListener("keydown", teclaEsc);
    return () => window.removeEventListener("keydown", teclaEsc);
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        ref={overlayRef}
        onClick={(e) => {
          if (e.target === overlayRef.current) onCerrar();
        }}
        aria-hidden="true"
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-[1px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        className={`relative w-full ${ANCHOS[tamano]} max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-2xl`}
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-900">{titulo}</h2>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="rounded-lg p-1.5 text-xl leading-none text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

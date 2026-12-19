import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variante = "primary" | "secondary" | "danger" | "exito" | "ghost";
type Tamano = "sm" | "md" | "lg";

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variante?: Variante;
  tamano?: Tamano;
  icono?: ReactNode;
  cargando?: boolean;
}

// Clases por variante — S10: estilos con Tailwind, sin CSS inline
const VARIANTES: Record<Variante, string> = {
  primary: "border-blue-700 bg-blue-700 text-white hover:bg-blue-800",
  secondary: "border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200",
  danger: "border-red-700 bg-red-700 text-white hover:bg-red-800",
  exito: "border-green-700 bg-green-700 text-white hover:bg-green-800",
  ghost: "border-transparent bg-transparent text-slate-700 hover:bg-slate-100",
};

const TAMANOS: Record<Tamano, string> = {
  sm: "px-2.5 py-1 text-xs",
  md: "px-3.5 py-2 text-sm",
  lg: "px-5 py-2.5 text-base",
};

// Botón personalizado: extends ButtonHTMLAttributes — §16.3 + Tailwind §S10
export function Boton({
  children,
  variante = "primary",
  tamano = "md",
  icono,
  cargando = false,
  disabled,
  type = "button",
  className = "",
  ...props
}: BotonProps) {
  const deshabilitado = disabled === true || cargando;

  return (
    <button
      type={type}
      disabled={deshabilitado}
      aria-busy={cargando || undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
        VARIANTES[variante]
      } ${TAMANOS[tamano]} ${
        deshabilitado ? "cursor-not-allowed opacity-60" : "cursor-pointer"
      } ${className}`}
      {...props}
    >
      {cargando ? (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : (
        icono
      )}
      {cargando ? "Cargando…" : children}
    </button>
  );
}

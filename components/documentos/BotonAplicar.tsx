"use client";

type BotonAplicarProps = {
  aplicado: boolean;
  deshabilitado?: boolean;
  onAplicar: () => void;
};

export default function BotonAplicar({
  aplicado,
  deshabilitado = false,
  onAplicar,
}: BotonAplicarProps) {
  return (
    <button
      type="button"
      onClick={onAplicar}
      disabled={aplicado || deshabilitado}
      className="rounded-lg bg-[#071d36] px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      {aplicado
        ? "Datos aplicados al formulario"
        : "Aplicar datos al formulario"}
    </button>
  );
}
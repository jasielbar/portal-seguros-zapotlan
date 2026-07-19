"use client";

type BotonAplicarProps = {
  aplicado: boolean;
  deshabilitado?: boolean;
  cargando?: boolean;
  onAplicar: () => void;
};

export default function BotonAplicar({
  aplicado,
  deshabilitado = false,
  cargando = false,
  onAplicar,
}: BotonAplicarProps) {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-sm">
        {aplicado ? (
          <span className="font-medium text-emerald-700">
            ✓ Los datos fueron aplicados correctamente al
            formulario.
          </span>
        ) : (
          <span className="text-gray-600">
            Revisa la información antes de enviarla al
            formulario.
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onAplicar}
        disabled={deshabilitado || cargando}
        className={`
          inline-flex items-center justify-center
          rounded-lg
          px-5 py-2.5
          text-sm font-semibold
          transition-all
          ${
            deshabilitado || cargando
              ? "cursor-not-allowed bg-gray-300 text-gray-500"
              : "bg-[#071d36] text-white hover:bg-[#0b2b52]"
          }
        `}
      >
        {cargando
          ? "Aplicando..."
          : aplicado
          ? "Datos aplicados"
          : "Aplicar al formulario"}
      </button>
    </div>
  );
}
"use client";

type SelectorDocumentoProps = {
  archivo: File | null;
  cargando: boolean;
  onSeleccionarArchivo: (archivo: File | null) => void;
  onAnalizar: () => void;
};

export default function SelectorDocumento({
  archivo,
  cargando,
  onSeleccionarArchivo,
  onAnalizar,
}: SelectorDocumentoProps) {
  return (
    <div>
      <input
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        disabled={cargando}
        onChange={(event) => {
          const archivoSeleccionado =
            event.target.files?.[0] ?? null;

          onSeleccionarArchivo(archivoSeleccionado);
        }}
        className="block w-full rounded-lg border border-gray-300 p-3 text-sm disabled:cursor-not-allowed disabled:bg-gray-100"
      />

      {archivo && (
        <div className="mt-4 rounded-lg bg-gray-50 p-3 text-sm text-gray-800">
          <p>
            <strong>Archivo seleccionado:</strong> {archivo.name}
          </p>

          <p>
            <strong>Tamaño:</strong>{" "}
            {(archivo.size / 1024 / 1024).toFixed(2)} MB
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={onAnalizar}
        disabled={!archivo || cargando}
        className="mt-4 rounded-lg bg-[#071d36] px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {cargando
          ? "Analizando documento..."
          : "Analizar documento"}
      </button>
    </div>
  );
}
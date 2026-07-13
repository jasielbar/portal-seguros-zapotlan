import { useEffect, useState } from "react";
import { UseFormSetValue } from "react-hook-form";
import { FormData } from "../FormularioEmision";

export function useCodigoPostal(codigoPostalActual: string, setValue: UseFormSetValue<FormData>) {
  const [colonias, setColonias] = useState<string[]>([]);
  const [cargandoCP, setCargandoCP] = useState(false);

  useEffect(() => {
    const cpLimpio = (codigoPostalActual || "").replace(/\D/g, "");

    if (cpLimpio.length === 5) {
      const consultarCodigoPostal = async () => {
        setCargandoCP(true);
        try {
          const respuesta = await fetch(`/api/codigo-postal/${cpLimpio}`);
          if (!respuesta.ok) throw new Error("Código postal no encontrado");
          
          const datos = await respuesta.json();
          
          setValue("estado", datos.estado || "");
          setValue("municipio", datos.municipio || "");
          setValue("ciudad", datos.ciudad || "");
          
          if (datos.colonias && datos.colonias.length > 0) {
            const listaColonias = datos.colonias.map((c: any) => c.nombre);
            setColonias(listaColonias);
            setValue("colonia", listaColonias[0]);
          } else {
            setColonias([]);
          }
        } catch (error) {
          console.error("Error al consultar el CP:", error);
          setColonias([]);
        } finally {
          setCargandoCP(false);
        }
      };

      consultarCodigoPostal();
    } else {
      setColonias([]);
    }
  }, [codigoPostalActual, setValue]);

  return { colonias, cargandoCP };
}
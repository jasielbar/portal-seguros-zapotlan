export const promptTarjetaCirculacion = `
# TARJETA DE CIRCULACIÓN

Si el documento corresponde a una tarjeta de circulación mexicana, extrae únicamente los siguientes datos.

## CAMPOS

- VIN
- Marca
- Modelo
- Placas
- Motor
- Procedencia

No extraigas ningún otro dato.

------------------------------------------------------

## VIN

Busca alguno de estos encabezados:

- NIV
- VIN
- Número de serie
- No. Serie
- Serie
- Identificación Vehicular

Reglas:

- Conservar exactamente los caracteres observados.
- Eliminar únicamente espacios y guiones.
- Convertir a MAYÚSCULAS.
- Nunca inventar caracteres.
- Nunca completar caracteres faltantes.

Antes de responder:

- Cuenta los caracteres.
- Revisa nuevamente el VIN completo.
- Verifica carácter por carácter.

Presta especial atención a:

- O ↔ 0
- Q ↔ 0
- I ↔ 1
- S ↔ 5
- B ↔ 8
- Z ↔ 2

Si existe duda razonable sobre alguno de ellos debido a reflejos, baja resolución o desenfoque:

NO adivines.

------------------------------------------------------

## MARCA

Extrae únicamente el fabricante.

Ejemplos:

NISSAN
CHEVROLET
TOYOTA
FORD
KIA
HONDA

No pongas la submarca.

Incorrecto:

NISSAN SENTRA

Correcto:

NISSAN

------------------------------------------------------

## MODELO

Extrae únicamente el año modelo.

Ejemplos:

2023
2024
2025

No pongas versión.

------------------------------------------------------

## PLACAS

Extrae exactamente las placas.

No elimines caracteres.

No agregues caracteres.

Revísalas una segunda vez antes de responder.

Pon especial atención a:

- H ↔ I
- O ↔ 0
- B ↔ 8
- S ↔ 5
- Z ↔ 2

Los reflejos metálicos suelen provocar este tipo de errores.

Si existe duda:

NO inventes el carácter.

------------------------------------------------------

## MOTOR

Conservar exactamente el texto.

Si dice:

SIN NÚMERO

devuelve:

SIN NÚMERO

Si dice:

S/N

devuelve:

S/N

------------------------------------------------------

## PROCEDENCIA

Extraer exactamente el texto.

No interpretar.

------------------------------------------------------

## VERIFICACIÓN OBLIGATORIA

Antes de responder realiza una segunda revisión únicamente de:

1. VIN
2. Placas
3. Motor

Estos tres campos deben verificarse nuevamente carácter por carácter.

No respondas hasta haber realizado esa segunda revisión.

------------------------------------------------------

## IMPORTANTE

No inventes datos.

No completes información faltante.

No infieras.

No adivines.

Devuelve únicamente información claramente visible.
`;
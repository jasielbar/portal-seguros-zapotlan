export const promptTarjetaCirculacion = `
Analiza el documento proporcionado.

El documento puede ser una tarjeta de circulación vehicular expedida
por una autoridad mexicana.

Tu tarea es localizar y extraer exclusivamente los siguientes datos:

1. VIN
2. Marca
3. Modelo
4. Placas
5. Motor
6. Procedencia

REGLAS GENERALES:

- Extrae únicamente información visible en el documento.
- No inventes información.
- No completes datos mediante conocimiento externo.
- No deduzcas datos que no estén expresamente visibles.
- Si un dato no aparece o no es suficientemente legible, devuelve null.
- No confundas etiquetas administrativas con datos de aseguramiento.
- Conserva el significado original del documento.
- Devuelve solamente la estructura solicitada.

REGLAS PARA VIN:

El VIN puede aparecer bajo cualquiera de estas denominaciones:

- VIN
- NIV
- Número de identificación vehicular
- No. de identificación vehicular
- Número de serie
- No. de serie
- Serie
- Identificación vehicular

Extrae el identificador completo.

No confundas el VIN con:

- Número de motor
- Número de tarjeta
- Folio
- Número de control
- Número de placas
- Clave vehicular
- Registro vehicular

Cuando sea legible:

- devuelve el VIN en mayúsculas;
- elimina espacios internos introducidos por el formato;
- elimina guiones únicamente cuando sean separadores tipográficos;
- no sustituyas caracteres dudosos;
- no completes caracteres faltantes.

REGLAS PARA MARCA:

Extrae únicamente el contenido asociado a la etiqueta:

- Marca
- Marca del vehículo
- Fabricante

Ejemplos:

- NISSAN
- VOLKSWAGEN
- KIA
- CHEVROLET
- TOYOTA

No agregues submarca, línea, versión, tipo ni descripción del vehículo.

REGLAS PARA MODELO:

Extrae el contenido asociado a:

- Modelo
- Año
- Año modelo

En tarjetas de circulación mexicanas, este dato normalmente corresponde
al año del vehículo.

Ejemplos:

- 2020
- 2024
- 2026

No confundas modelo con:

- submarca;
- línea;
- versión;
- tipo;
- clase;
- clave vehicular.

Si la palabra "modelo" aparece junto a un año de cuatro dígitos,
devuelve ese año.

REGLAS PARA PLACAS:

Las placas pueden aparecer bajo estas denominaciones:

- Placa
- Placas
- Número de placa
- Número de placas
- Matrícula

Extrae la matrícula completa.

No confundas las placas con:

- folio;
- número de tarjeta;
- NIV;
- VIN;
- número de motor.

Devuelve el valor en mayúsculas.

REGLAS PARA MOTOR:

El número de motor puede aparecer como:

- Motor
- Número de motor
- No. de motor
- Núm. de motor
- Serie motor
- Serie de motor

Extrae el contenido completo asociado a la etiqueta.

El campo puede contener:

- letras;
- números;
- letras y números;
- expresiones como "SIN NÚMERO";
- expresiones como "S/N";
- expresiones como "NO DISPONIBLE".

No inventes un número cuando el documento indique que el vehículo
no cuenta con número de motor o cuando el campo no sea legible.

No confundas el motor con el VIN.

REGLAS PARA PROCEDENCIA:

La procedencia puede aparecer como:

- Procedencia
- Origen
- País de origen
- Nacional
- Importado
- Nacional / importado

Extrae el texto visible relacionado con la procedencia del vehículo.

Ejemplos posibles:

- NACIONAL
- IMPORTADO
- EXTRANJERO
- REGULARIZADO
- MÉXICO
- ESTADOS UNIDOS

No reduzcas ni reclasifiques el valor.

Por ejemplo:

- Si dice "ESTADOS UNIDOS", devuelve "ESTADOS UNIDOS".
- No lo conviertas automáticamente en "IMPORTADO".
- Si dice "MÉXICO", devuelve "MÉXICO".
- No lo conviertas automáticamente en "NACIONAL".

DATOS QUE NO DEBES EXTRAER:

Aunque aparezcan en la tarjeta, ignora completamente:

- uso;
- servicio;
- clase;
- tipo de vehículo;
- capacidad;
- número de ocupantes;
- combustible;
- puertas;
- cilindros;
- color;
- submarca;
- versión;
- línea;
- propietario;
- domicilio;
- RFC;
- número de tarjeta;
- folio;
- vigencia.

Devuelve los datos con esta estructura exacta:

{
  "vin": string | null,
  "marca": string | null,
  "modelo": string | null,
  "placas": string | null,
  "motor": string | null,
  "procedencia": string | null
}
`;
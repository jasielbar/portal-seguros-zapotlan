export function formatearFechaMX(fechaISO: string): string {
  if (!fechaISO) return "";

  const [year, month, day] = fechaISO.split("-");

  if (!year || !month || !day) return fechaISO;

  return `${day}/${month}/${year}`;
}

export function formatearFechaLargaMX(fechaISO: string): string {
  if (!fechaISO) return "";

  const [year, month, day] = fechaISO.split("-").map(Number);

  if (!year || !month || !day) return fechaISO;

  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
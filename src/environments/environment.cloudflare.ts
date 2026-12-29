// En Cloudflare la web y la API comparten dominio: `/backend/*` llega a la API por un
// enlace interno (ver cloudflare/worker.js). No se usa `/api` porque fake.interceptor.ts
// responde esas rutas con datos falsos.
export const environment = {
  production: true,
  apiUrl: '/backend',
  // Varias academias: se entra con una clave y se pueden registrar nuevas. En Node hay una sola.
  academies: true
};

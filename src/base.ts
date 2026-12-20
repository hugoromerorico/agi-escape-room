// Prefijo de la web en el dominio compartido (cherrykite.com/agi). Todo cuelga de aquí,
// también en local (http://localhost:8787/agi). Los HTML de public/agi lo repiten a mano.
// Para cambiarlo: esta constante, la carpeta public/agi, los HTML y las rutas de wrangler.jsonc.
export const BASE = "/agi";

/** Partes de la ruta por debajo de BASE, o null si la ruta no es de la web. */
export function partesRuta(pathname: string): string[] | null {
  if (pathname !== BASE && !pathname.startsWith(`${BASE}/`)) return null;
  return pathname.slice(BASE.length).split("/").filter(Boolean);
}

// Leer una consulta ENTERA, por trozos.
//
// PostgREST corta cada respuesta por arriba —mil filas por defecto en
// Supabase— y lo hace sin avisar: no hay error, sólo menos filas. Una consulta
// que puede crecer sin techo (la agenda, la clientela) devuelve RECORTADO en
// cuanto la barbería pasa de ese número. Pasó de verdad el 2026-12-16: las
// citas vivas llegaron a 1004 y cuatro dejaron de verse en el panel (#183).
//
// Por eso se piden trozos de mil hasta que uno viene corto. `construir` tiene
// que devolver una consulta NUEVA cada vez, ya filtrada y con un ORDER BY que
// no empate nunca (acabar en `id`): sin orden estable, Postgres puede repetir
// o saltarse filas entre un trozo y el siguiente.
//
// Devuelve { data, error } como cualquier consulta de supabase-js, para que
// quien la use la trate igual que una consulta de las de siempre.
export const TROZO = 1000;

export async function traerPorTrozos(construir) {
  const filas = [];
  for (let desde = 0; ; desde += TROZO) {
    const { data, error } = await construir().range(desde, desde + TROZO - 1);
    if (error) return { data: null, error };
    const lote = data || [];
    filas.push(...lote);
    if (lote.length < TROZO) return { data: filas, error: null };
  }
}

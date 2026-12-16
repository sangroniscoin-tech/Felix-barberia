// Lo que ve el panel de Félix, y solo el panel: las citas con nombre y
// teléfono, y la lista de espera entera.
//
// Esto es lo que /api/bootstrap dejó de servir a todo el mundo. Vive aquí
// detrás de la clave que se cerró antes, y ésa es la razón de que cerrar el
// panel tuviera que ir primero: sin una puerta con llave no había ningún
// sitio desde el que darle a Félix lo que sí necesita ver.
import { getSupabase, fail, methodNotAllowed } from "./_lib/supabase.js";
import { appointmentPanelOut, waitlistOut, closeOut } from "./_lib/shape.js";
import { requireAdmin } from "./_lib/adminAuth.js";
import { armarCopia } from "./_lib/copia.js";
import { restaurarCopia, CopiaInvalida } from "./_lib/restaurar.js";
import { CLAVE_ULTIMA_COPIA } from "./_lib/meta.js";
import { leerParam } from "./_lib/query.js";
import { traerPorTrozos } from "./_lib/trozos.js";

// Un día, o nada. Lo que llegue en la query lo escribe quien quiera: si no es
// exactamente una fecha, no se consulta nada — nunca se mete en la consulta
// tal cual. Se valida aquí, en el servidor, como todo lo demás.
function pedirDia(valor) {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return null;
  return valor;
}

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") return methodNotAllowed(res, ["GET", "POST"]);

  // Primero la puerta, antes de mirar el cuerpo y antes de tocar la base de
  // datos. El POST exige el pase exactamente igual que el GET: es la misma
  // puerta, y nada de lo que mande quien no se ha identificado se interpreta.
  const denied = requireAdmin(req);
  if (denied) return res.status(denied.status).json(denied.body);

  try {
    const supabase = getSupabase();

    // Meter la copia de vuelta (#125). Es una RAMA de esta ruta y no una
    // función nueva, por el mismo motivo que la copia: `api/` está en el techo
    // de 12 del plan Hobby de Vercel. La ruta que ENTREGA la copia es la que la
    // recibe de vuelta, y la llave del panel ya está comprobada aquí arriba.
    //
    // SÓLO AÑADE: no borra, no pisa y no actualiza ni una fila. Todo eso vive
    // en _lib/restaurar.js, que es donde está explicado por qué.
    if (req.method === "POST") {
      let doc = req.body;
      if (typeof doc === "string") {
        try { doc = JSON.parse(doc); } catch { doc = null; }
      }
      try {
        const informe = await restaurarCopia(supabase, doc);
        // Recuentos, pero de una operación del panel: no se cachean tampoco.
        res.setHeader("Cache-Control", "no-store, private");
        return res.status(200).json({ ok: true, informe });
      } catch (e) {
        // Un archivo que no es una copia de esta web se rechaza entero, con un
        // mensaje que se le puede enseñar tal cual, y SIN ESCRIBIR NI UNA FILA:
        // la validación ocurre antes del primer INSERT.
        if (e instanceof CopiaInvalida) {
          return res.status(400).json({ ok: false, reason: "invalid_backup", message: e.message });
        }
        throw e;
      }
    }

    // La copia de seguridad entera. Es una RAMA de esta ruta y no una función
    // nueva: `api/` está en el techo de 12 del plan Hobby de Vercel. Sale por
    // aquí porque aquí es donde ya está la llave del panel — y la llave ya se
    // ha comprobado arriba, antes de tocar la base de datos.
    //
    // Quien no pide la copia no se entera de que existe: sin el parámetro, la
    // respuesta de siempre no lleva ni un campo de más por este lado.
    if (leerParam(req, "copia")) {
      const copia = await armarCopia(supabase);
      // Datos personales: no se cachean en ningún sitio, nunca. Menos aún
      // éstos, que son la clientela entera en un solo fichero.
      res.setHeader("Cache-Control", "no-store, private");
      return res.status(200).json({ ok: true, copia });
    }

    // Las canceladas de UN día, y sólo si se piden. Es lo que deja que tocar
    // un aviso de cancelación abra la ficha de quien canceló: sin esto no hay
    // forma de volver a verle, porque la consulta de siempre las excluye.
    //
    // Un día concreto y no todas: el panel no tiene ninguna pantalla de
    // canceladas —eso es otra tarea— y lo que no hace falta no se sirve.
    const dia = pedirDia(leerParam(req, "canceladas"));

    const consultas = [
      // Esta consulta NO cambia. El dinero, los recuentos, los rankings y la
      // lista del día salen de aquí, y las canceladas siguen fuera de todos.
      //
      // Por trozos (#183): pasa de mil filas, que es lo máximo que Supabase
      // devuelve de una vez, y lo que sobraba desaparecía del panel sin aviso.
      traerPorTrozos(() =>
        supabase.from("appointments").select("*")
          .eq("is_sample_data", false).neq("status", "cancelled")
          .order("appointment_date").order("start_time").order("id")
      ),
      supabase.from("waitlist").select("*").order("created_at"),
      // Los cierres de caja, todos. Es una fila por día trabajado y sólo
      // lleva una fecha y dos importes: cabe de sobra aquí, y así el panel
      // reparte el dinero de cualquier día, semana o mes sin una segunda
      // vuelta al servidor por cada pantalla que se abre.
      supabase.from("daily_closes").select("*").order("close_date"),
      // Cuándo se descargó la última copia. Una fila de app_meta, o ninguna si
      // no se ha hecho nunca. Viaja con el resto de la carga del panel para
      // que el recordatorio esté en pantalla desde que Félix entra, sin una
      // segunda vuelta al servidor sólo para una fecha.
      supabase.from("app_meta").select("value").eq("key", CLAVE_ULTIMA_COPIA).maybeSingle(),
    ];
    if (dia) {
      consultas.push(
        supabase.from("appointments").select("*")
          .eq("is_sample_data", false)
          .eq("status", "cancelled")
          .eq("appointment_date", dia)
      );
    }

    const [appointments, waitlist, closes, ultimaCopia, cancelled] = await Promise.all(consultas);
    for (const r of [appointments, waitlist, closes, ultimaCopia, cancelled]) {
      if (r && r.error) throw new Error(r.error.message);
    }

    // Datos personales: no se cachean en ningún sitio, nunca.
    res.setHeader("Cache-Control", "no-store, private");

    const salida = {
      ok: true,
      appointments: appointments.data.map(appointmentPanelOut),
      waitlist: waitlist.data.map(waitlistOut),
      closes: closes.data.map(closeOut),
      // null significa "no se ha hecho nunca una copia", que es distinto de
      // "todavía no se sabe". El panel tiene que poder decir las dos cosas.
      lastBackup: (ultimaCopia.data && ultimaCopia.data.value) || null,
    };
    // Sin el parámetro, la respuesta es exactamente la de siempre: ni un campo
    // más. Quien no pregunta por canceladas no se entera de que existen.
    if (dia) salida.cancelled = cancelled.data.map(appointmentPanelOut);

    return res.status(200).json(salida);
  } catch (e) {
    return fail(res, e);
  }
}

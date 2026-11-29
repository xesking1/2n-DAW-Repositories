// FASE G. Rep el conjunt d'eines 't' (taller) i retorna un array amb els resultats de les proves.
export function provesPropies(t) {
  const resultats = [];

  // -------------------------------------------------------------------------
  // PRUEBA 1 (LÍMITE): Actualizar prestades al máximo exacto permitido (total = 8 en MAT-001)
  // -------------------------------------------------------------------------
  const catLimit = t.nouCataleg();
  const catActualitzat = t.actualitzaPrestades(catLimit, "MAT-001", 8);
  const esperatLimit = 8;
  const obtingutLimit = catActualitzat[0].prestades;

  resultats.push({
    cas: "Límit: actualitzaPrestades de MAT-001 al màxim exacte (8)",
    esperat: esperatLimit,
    obtingut: obtingutLimit,
    // Comprobamos también que el catálogo original sigue intacto en 3 (inmutabilidad)
    correcte: obtingutLimit === esperatLimit && catLimit[0].prestades === 3
  });

  // -------------------------------------------------------------------------
  // PRUEBA 2 (ERROR): Rechazar préstamo por falta de stock (MAT-002 tiene 4 de 4 prestadas)
  // -------------------------------------------------------------------------
  const catError = t.nouCataleg();
  let obtingutError = "Cap error llançat";

  try {
    t.autoritza(catError, { materialId: "MAT-002", quantitat: 1, dies: 2 }, "ordinari");
  } catch (error) {
    // Si entra en el catch, significa que la función ha rechazado correctamente la solicitud
    obtingutError = `Error capturat: ${error.message}`;
  }

  resultats.push({
    cas: "Error: autoritza rebutja MAT-002 sense estoc disponible",
    esperat: "Llança Error per falta d'estoc",
    obtingut: obtingutError,
    correcte: obtingutError.startsWith("Error capturat:")
  });

  // -------------------------------------------------------------------------
  // PRUEBA 3 (SECUENCIA): Ciclo completo de autorización + préstamo + devoluciones parciales
  // -------------------------------------------------------------------------
  const catSeq = t.nouCataleg();
  // Paso 1: Autorizamos el préstamo con política 'projecte' (14 días, máx 2 unidades)
  const aut = t.autoritza(catSeq, { materialId: "mat-004", quantitat: 2, dies: 14 }, "projecte");
  // Paso 2: Creamos la instancia de Prestec con los datos normalizados
  const prestec = new t.Prestec(aut.materialId, aut.quantitat);
  // Paso 3: Devolvemos 1 unidad y comprobamos pendiente
  const pendentParcial = prestec.retorna(1);
  // Paso 4: Devolvemos la última unidad y comprobamos cierre
  const pendentFinal = prestec.retorna(1);
  const tancat = prestec.estaTancat();

  const esperatSeq = "pendentParcial=1, pendentFinal=0, tancat=true";
  const obtingutSeq = `pendentParcial=${pendentParcial}, pendentFinal=${pendentFinal}, tancat=${tancat}`;

  resultats.push({
    cas: "Seqüència: autoritza (projecte) -> Prestec -> retorna(1) -> retorna(1) -> estaTancat()",
    esperat: esperatSeq,
    obtingut: obtingutSeq,
    correcte: obtingutSeq === esperatSeq
  });

  return resultats;
}
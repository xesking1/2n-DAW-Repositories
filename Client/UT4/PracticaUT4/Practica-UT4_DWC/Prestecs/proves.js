// FASE G. Rep el conjunt d'eines 't' (taller) i retorna un array amb els resultats de les proves.
export function provesPropies(t) {
  const resultats = [];

  // -------------------------------------------------------------------------
  // PROVA 1 (LÍMIT): actualitzar prestades al màxim exacte permès (total = 8 a MAT-001)
  // i comprovar que un més (9) ja es rebutja.
  // -------------------------------------------------------------------------
  const catLimit = t.nouCataleg();
  const catActualitzat = t.actualitzaPrestades(catLimit, "MAT-001", 8);
  const obtingutLimit = catActualitzat[0].prestades;

  let rebutja9 = false;
  try {
    t.actualitzaPrestades(catLimit, "MAT-001", 9);
  } catch (error) {
    rebutja9 = true;
  }

  resultats.push({
    cas: "Límit: actualitzaPrestades de MAT-001 a 8 (màxim) s'accepta i a 9 es rebutja",
    esperat: "prestades=8, original=3, 9 rebutjat=true",
    obtingut: `prestades=${obtingutLimit}, original=${catLimit[0].prestades}, 9 rebutjat=${rebutja9}`,
    // També comprovam que el catàleg original continua amb 3 (no s'ha mutat)
    correcte: obtingutLimit === 8 && catLimit[0].prestades === 3 && rebutja9
  });

  // -------------------------------------------------------------------------
  // PROVA 2 (ERROR): rebutjar un préstec per falta d'estoc (MAT-002 té 4 de 4 prestades)
  // Les dades són textos, com les del formulari.
  // -------------------------------------------------------------------------
  const catError = t.nouCataleg();
  let obtingutError = "Cap error llançat";

  try {
    t.autoritza(catError, { materialId: "MAT-002", quantitat: "1", dies: "2" }, "ordinari");
  } catch (error) {
    // Capturam l'error aquí perquè la resta de proves es puguin executar
    obtingutError = `Error capturat: ${error.message}`;
  }

  resultats.push({
    cas: "Error: autoritza rebutja MAT-002 sense estoc disponible",
    esperat: "Error capturat: No hay suficientes unidades disponibles para el material solicitado",
    obtingut: obtingutError,
    // L'error ha de ser el d'estoc (no un altre) i el catàleg no ha de canviar
    correcte: obtingutError.includes("unidades disponibles") && catError[1].prestades === 4
  });

  // -------------------------------------------------------------------------
  // PROVA 3 (SEQÜÈNCIA): autorització + préstec + retorns parcials fins a tancar-lo
  // -------------------------------------------------------------------------
  const catSeq = t.nouCataleg();
  // Pas 1: autoritzam 3 unitats de MAT-004 (6 lliures) amb la política ordinari (fins a 7 dies)
  const aut = t.autoritza(catSeq, { materialId: " mat-004 ", quantitat: "3", dies: "7" }, "ordinari");
  // Pas 2: cream el préstec amb les dades normalitzades
  const prestec = new t.Prestec(aut.materialId, aut.quantitat);
  const pendentInicial = prestec.pendent();
  // Pas 3: retorn parcial d'1 unitat
  const pendentParcial = prestec.retorna(1);
  const tancatParcial = prestec.estaTancat();
  // Pas 4: retornam les 2 que queden
  const pendentFinal = prestec.retorna(2);
  const tancatFinal = prestec.estaTancat();

  const esperatSeq = "id=MAT-004, inicial=3, parcial=2, tancat=false, final=0, tancat=true";
  const obtingutSeq = `id=${prestec.materialId}, inicial=${pendentInicial}, parcial=${pendentParcial}, ` +
    `tancat=${tancatParcial}, final=${pendentFinal}, tancat=${tancatFinal}`;

  resultats.push({
    cas: "Seqüència: autoritza (ordinari) -> Prestec(3) -> retorna(1) -> retorna(2) -> estaTancat()",
    esperat: esperatSeq,
    obtingut: obtingutSeq,
    correcte: obtingutSeq === esperatSeq
  });

  return resultats;
}

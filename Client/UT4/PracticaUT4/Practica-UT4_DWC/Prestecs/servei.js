import { validaSollicitud } from "./validacio.js";
import { cercaMaterial } from "./cataleg.js";
import { politiques } from "./politiques.js";
// FASE F. Combina A+B+política. No modifica el catàleg.
export function autoritza(cataleg, dades, nomPolitica) {
  const sollicitud = validaSollicitud(dades);
  const material = cercaMaterial(cataleg, sollicitud.materialId);
  if (material === null) {
    throw new Error("El materialId no existeix al catàleg");
  }
  const unidadesDisponibles = material.total - material.prestades;
  if (sollicitud.quantitat > unidadesDisponibles) {
    throw new Error("No hay suficientes unidades disponibles para el material solicitado");
  }
  if (typeof nomPolitica !== "string" || !Object.hasOwn(politiques, nomPolitica)) {
    throw new Error("La política especificada no existe");
  }
  const cumplePolitica = politiques[nomPolitica](sollicitud);
  if (!cumplePolitica) {
    throw new Error("La solicitud no cumple con la política especificada");
  }
  return {
    materialId: sollicitud.materialId,
    quantitat: sollicitud.quantitat,
    dies: sollicitud.dies,
    politica: nomPolitica
  };
}

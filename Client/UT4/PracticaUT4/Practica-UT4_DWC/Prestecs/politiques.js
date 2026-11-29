// FASE F. Rep dades normalitzades i retorna true o false.
export function ordinari(sollicitud) {
  return sollicitud.dies <= 7;
}

export function aula(sollicitud) {
  return sollicitud.dies <= 1;
}

export function projecte(sollicitud) {
  return sollicitud.dies <= 14 && sollicitud.quantitat <= 2;
}
// Proporcionat: registre de funcions, no de resultats.
export const politiques = { ordinari, aula, projecte };

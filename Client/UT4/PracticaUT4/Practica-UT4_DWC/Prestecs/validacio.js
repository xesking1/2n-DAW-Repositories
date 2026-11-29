// FASE A. Completa la funció. Contracte detallat a enunciat.md.
export function validaSollicitud(dades, diesMax = 14) {
  if (!Number.isInteger(diesMax) || diesMax < 1) {
    throw new Error("El màxim de dies ha de ser un enter positiu");
  }

  // No objeto
  if (dades === null || typeof dades !== "object" || Array.isArray(dades)) {
    throw new Error("Dades no vàlides: l'objecte de dades és buit o no és un objecte");
  }

  // Comprobar tipo y vacío
  if (typeof dades.materialId !== "string" || dades.materialId.trim() === "") {
    throw new Error("Dades no vàlides: el camp 'materialId' és obligatori i ha de ser un text no buit");
  }
  if (typeof dades.quantitat !== "string" || dades.quantitat.trim() === "") {
    throw new Error("Dades no vàlides: el camp 'quantitat' és obligatori i ha de ser un text no buit");
  }
  if (typeof dades.dies !== "string" || dades.dies.trim() === "") {
    throw new Error("Dades no vàlides: el camp 'dies' és obligatori i ha de ser un text no buit");
  }

  // Conversión
  const materialId = dades.materialId.trim().toUpperCase();
  const quantitat = Number(dades.quantitat);
  const dies = Number(dades.dies);
  // Quantitat enter >= 1
  if (!Number.isInteger(quantitat) || quantitat < 1) {
    throw new Error("La quantitat ha de ser un enter igual o superior a 1");
  }
  // Días no entero o fuera de rango
  if (!Number.isInteger(dies) || dies < 1 || dies > diesMax) {
    throw new Error(`Els dies han de ser un enter entre 1 i ${diesMax}`);
  }

  return { materialId, quantitat, dies };
}
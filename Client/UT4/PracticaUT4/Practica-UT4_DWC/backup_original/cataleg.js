import { comprovaMaterial } from "./suport.js";
// FASE B. cercaMaterial: objecte o null, sense modificar.
export function cercaMaterial(cataleg, id) {
  for (const material of cataleg) {
    if (material.id === id) {
      return material;
    }
  }
  return null;
}
// FASE B. afegeixMaterial: modifica l’array i retorna la nova longitud.
// Usa comprovaMaterial (proporcionada) i cercaMaterial (la teva funció).
export function afegeixMaterial(cataleg, material) {
  comprovaMaterial(material);
    if (cercaMaterial(cataleg, material.id) !== null) {
      throw new Error(`El material amb id ${material.id} ja existeix al catàleg.`);
    }
    cataleg.push(material);
    return cataleg.length;
}

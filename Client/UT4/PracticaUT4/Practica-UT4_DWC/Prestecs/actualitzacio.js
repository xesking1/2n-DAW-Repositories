import { cercaMaterial } from "./cataleg.js";
// FASE D. n és nombre; retorna còpies sense modificar el catàleg.
export function actualitzaPrestades(cataleg, id, n) {
  const material = cercaMaterial(cataleg, id);
  if (material === null) {
    throw new Error("No se ha encontrado el material con esa id:" + id);
  }
  if (!Number.isInteger(n) || n < 0 || n > material.copies) {
    throw new Error("El numero de prestados tiene que ser un entero entre 0 y " + material.total);
  }
  return cataleg.map(item => {
    if (item.id === id) {
      return { ...item, prestades: n };
    }
    return item;
  });
}

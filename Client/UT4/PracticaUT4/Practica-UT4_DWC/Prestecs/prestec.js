// FASE E. Un préstec independent del catàleg.
export class Prestec {
  constructor(materialId, quantitat) {
    if (typeof materialId !== "string" || materialId.trim() === "") {
      throw new Error("El materialId debe ser un string no vacío");
    }
    if (!Number.isInteger(quantitat) || quantitat <= 0) {
      throw new Error("La quantitat debe ser un número entero positivo");
    }
    this.materialId = materialId.trim().toUpperCase();
    this.quantitat = quantitat;
    this.retornades = 0;
  }

  pendent() {
    return this.quantitat - this.retornades;
  }

  retorna(quantitat = 1) {
    if (!Number.isInteger(quantitat) || quantitat <= 0) {
      throw new Error("La quantitat a retornar debe ser un número entero positivo");
    }
    if (quantitat > this.pendent()) {
      throw new Error("No se pueden retornar más copias de las que están pendientes");
    }
    this.retornades += quantitat;
    return this.pendent();
  }

  estaTancat() {
    return this.pendent() === 0;
  }
}

export function disponibles(cataleg, categoria = "totes") {
  return cataleg.filter(material => {
    const teLliures = material.total > material.prestades;
    const mateixaCategoria = categoria === "totes" || material.categoria === categoria;
    return teLliures && mateixaCategoria;
  });
}

export function etiquetes(cataleg) {
  return cataleg.map(material => `${material.id}: ${material.nom}`);
}

export function resumCataleg(cataleg) {
  return cataleg.reduce((acumulat, material) => {
    return {
      materials: acumulat.materials + 1,
      unitats: acumulat.unitats + material.total,
      prestades: acumulat.prestades + material.prestades,
      disponibles: acumulat.disponibles + (material.total - material.prestades)
    };
  }, { materials: 0, unitats: 0, prestades: 0, disponibles: 0 });
}
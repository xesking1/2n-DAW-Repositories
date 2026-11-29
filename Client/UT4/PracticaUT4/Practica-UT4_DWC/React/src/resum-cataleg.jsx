import { resumCataleg } from "./consultes.js";

// H2. Prop materials: array de materials vàlids.
export function ResumCataleg({ materials }) {
  // Crida resumCataleg(materials) i presenta els quatre recomptes.
  // Punt 3
  const resum = resumCataleg(materials);

  return(
    <div className="resum">
      <p>Tipus de material: {resum.materials}</p>
      <p>Unitats totals: {resum.unitats}</p>
      <p>Unitats prestades: {resum.prestades}</p>
      <p>Unitats disponibles: {resum.disponibles}</p>
    </div>
  );
}

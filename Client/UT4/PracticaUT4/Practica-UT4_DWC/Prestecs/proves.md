# Documentació de proves i depuració — Fase G

## 1. Taula de casos de prova (`provesPropies`)

| Cas de prova | Entrada | Resultat esperat | Resultat obtingut | Estat |
| :--- | :--- | :--- | :--- | :--- |
| **Límit** (`actualitzaPrestades`) | `nouCataleg()`, `"MAT-001"`, `n = 8` i després `n = 9` | `prestades = 8` al nou array, `3` a l'original i `9` rebutjat | `prestades=8, original=3, 9 rebutjat=true` | Correcte |
| **Error** (`autoritza` sense estoc) | `{ materialId: "MAT-002", quantitat: "1", dies: "2" }`, `"ordinari"` | Llança `Error` per falta d'estoc (4 de 4 prestades) i el catàleg no canvia | `Error capturat: No hay suficientes unidades disponibles...` | Correcte |
| **Seqüència** (flux complet) | `autoritza(" mat-004 ", "3", "7", "ordinari")` → `new Prestec` → `retorna(1)` → `retorna(2)` | `id=MAT-004`, pendent `3` → `2` (obert) → `0` (tancat) | `id=MAT-004, inicial=3, parcial=2, tancat=false, final=0, tancat=true` | Correcte |

## 2. Incidència detectada i corregida

* **Entrada:** `actualitzaPrestades(nouCataleg(), "MAT-001", 9)`
* **Resultat esperat:** Llança `Error`, perquè MAT-001 només té 8 unitats en total.
* **Resultat obtingut abans de corregir:** Retornava un catàleg nou amb `prestades: 9`.
* **Causa:** A `actualitzacio.js` la condició feia servir `material.copies`, una propietat que no existeix. `n > undefined` sempre és `false`, i per això no es rebutjava cap valor massa gran.
* **Correcció:** Canviar `material.copies` per `material.total`. Ara la prova de límit rebutja el 9.

Altres errors trobats en revisar el projecte:

* `Prestec.retorna()` no retornava el nou pendent (el botó E mostrava `parcial` buit). Ara fa `return this.pendent()`.
* El constructor de `Prestec` no netejava ni passava a majúscules el `materialId`.
* `autoritza` feia servir `in` en lloc de `Object.hasOwn`, i acceptava `"toString"` com a política.
* `proves.js` passava `quantitat` i `dies` com a números i `validaSollicitud` els rebutjava abans d'arribar a l'estoc.

## 3. Justificació amb pausa del depurador (DevTools)

Punt de ruptura a `actualitzacio.js`, a la línia `if (!Number.isInteger(n) || n < 0 || n > material.copies)`, executant el botó G amb el codi sense corregir:

* **Variables a `Scope`:**
  * `n`: `9`
  * `material`: `{ id: "MAT-001", nom: "Portàtil", categoria: "tecnologia", total: 8, prestades: 3 }`
  * `material.copies` (a Watch): `undefined`
* **Diagnòstic:** Com que `material.copies` és `undefined`, la comparació `9 > undefined` dona `false` i la funció continua. El valor correcte per comparar és `material.total` (`8`).

# Documentació de proves i depuració — Fase G

## 1. Taula de casos de prova (`provesPropies`)

| Cas de prova | Entrada | Resultat esperat | Resultat obtingut | Estat |
| :--- | :--- | :--- | :--- | :--- |
| **Límit** (`actualitzaPrestades`) | `cataleg`, `"MAT-001"`, `n = 8` | `prestades = 8` al nou array i `3` a l'original | `8` (original intacte a `3`) | Correcte |
| **Error** (`autoritza` sense estoc) | `cataleg`, `{ materialId: "MAT-002", quantitat: 1, dies: 2 }`, `"ordinari"` | Llança `Error` perquè `total === prestades` (4 de 4) | `Error` capturat al bloc `catch` | Correcte |
| **Seqüència** (flux complet) | `autoritza("mat-004", 2, 14, "projecte")` → `Prestec` → `retorna(1)` × 2 | `pendent` passa de `2` → `1` → `0` i `estaTancat() === true` | `pendentParcial=1, pendentFinal=0, tancat=true` | Correcte |

## 2. Casos intercanviats i incidència provocada/detectada

* **Entrada:** `autoritza(cataleg, { materialId: "MAT-001", quantitat: 2, dies: 3 }, "aula")`
* **Resultat esperat:** Llança `Error` perquè la política `aula` només permet préstecs d'1 dia com a màxim.
* **Resultat obtingut (error provocat per a diagnòstic):** En una prova controlada es va canviar temporalment la condició de `aula(sollicitud)` a `sollicitud.dies >= 1`, provocant que acceptés préstecs de 3 dies en lloc de rebutjar-los.
* **Causa:** Operador relacional invertit (`>=` en lloc de `<=`) a `politiques.js`.
* **Correcció:** Restaurar `return sollicitud.dies <= 1;` a la funció `aula` de `politiques.js`.

## 3. Justificació amb pausa del depurador (DevTools)

S'ha establert un punt de ruptura (*breakpoint*) a `servei.js` a la línia `const unitatsDisponibles = material.total - material.prestades;` durant l'execució del botó G:

* **Estat de les variables a `Scope`:**
  * `sollicitud`: `{ materialId: "MAT-002", quantitat: 1, dies: 2 }`
  * `material`: `{ id: "MAT-002", nom: "Càmera", categoria: "audiovisual", total: 4, prestades: 4 }`
* **Diagnòstic:** En inspeccionar `material.total` (`4`) i `material.prestades` (`4`), es verifica que `unitatsDisponibles` pren el valor `0`. Com que `sollicitud.quantitat` (`1`) és superior a `0`, es confirma que la condició `sollicitud.quantitat > unitatsDisponibles` s'avalua a `true` i dispara l'excepció esperada sense modificar el catàleg.
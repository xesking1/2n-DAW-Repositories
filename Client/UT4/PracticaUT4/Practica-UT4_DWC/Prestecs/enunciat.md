# Taller UT4 - Préstamos de material

Un único proyecto para las fases A-G, en parejas. No es la práctica individual P2. Los datos son ficticios. Los botones son casos de prueba: cada clic comienza con un catálogo nuevo y no guarda préstamos.

## Puesta en marcha

Descomprime el ZIP una vez. Abre la carpeta `prestecs` con el editor y sírvela por HTTP con el servidor local habitual. No abras `index.html` desde `file://`. Alternativa con Python: `python3 -m http.server 8000 --bind 127.0.0.1`, ejecutada dentro de la carpeta. `python3` inicia Python, `-m` ejecuta el módulo `http.server`, `8000` es el puerto y `--bind` limita el acceso a este ordenador. Abre `http://127.0.0.1:8000/index.html`. Ctrl+C detiene el servidor.

`index.html` carga `app.js` con `type="module"`. Las líneas `export`/`import` están preparadas. `export` expone un nombre e `import { nom } from "./fitxer.js"` lo recupera de otro archivo. Mantén estos nombres y rutas. En el bloque 6 profundizaremos en los módulos.

En Console, las funciones están en `taller`: por ejemplo, `taller.nouCataleg()` y `taller.validaSollicitud(dades)`. `app.js` proporciona este puente porque las funciones de los módulos no son globales automáticamente. Si no existe `taller`, revisa errores de carga e imports. Guarda y recarga después de editar. Si repites declaraciones `const` en Console, recarga antes.

Un mensaje «Pendent A/B/…» es intencionado: sustituye el cuerpo de la función indicada. Importar una función pendiente no la ejecuta. Puedes probar una fase sin haber acabado las posteriores. No cambies `dades.js`, `suport.js`, `app.js`, HTML o CSS para superar una prueba.

## Datos y reglas comunes

| id | nom | categoria | total | prestades | disponibles |
| --- | --- | --- | ---: | ---: | ---: |
| MAT-001 | Portàtil | tecnologia | 8 | 3 | 5 |
| MAT-002 | Càmera | audiovisual | 4 | 4 | 0 |
| MAT-003 | Projector | audiovisual | 3 | 1 | 2 |
| MAT-004 | Micròfon | audiovisual | 6 | 0 | 6 |

`Disponibles` es un cálculo (`total - prestades`), no un campo guardado. Total inicial: 4 materiales, 21 unidades, 8 prestadas y 13 disponibles. Solo trabajamos las categorías `tecnologia` y `audiovisual`.

Los campos del formulario son textos: `{ materialId: " mat-001 ", quantitat: "2", dies: "3" }`. `dades` es el nombre del parámetro que recibe este objeto, no una variable que tengas que buscar en `dades.js`. `app.js` lo construye leyendo los inputs. En Console también puedes crearlo directamente.

## Ayudas proporcionadas

Solo hay dos ayudas de lógica. El resto son las funciones que completarás o el cableado visual.

- `nouCataleg()` en `dades.js`: no recibe argumentos; devuelve un array nuevo y cuatro objetos nuevos en cada llamada; no modifica ningún dato externo y no lanza errores en el uso previsto.
- `comprovaMaterial(material)` en `suport.js`: devuelve el mismo objeto si es válido, o lanza Error; no modifica datos. Exige `id`, `nom` y `categoria` textuales no vacíos; `id` limpio y en mayúsculas; categoría conocida; `total` entero ≥ 1 y `prestades` entero entre 0 y `total`. No comprueba duplicados ni normaliza el material. Solo hace falta en B.

Por ejemplo: `taller.comprovaMaterial({id:"MAT-005",nom:"Tauleta",categoria:"tecnologia",total:2,prestades:0})`. La función valida, pero no añade el objeto al catálogo.

## Fase A - Validar una solicitud (65 min)

**Edita:** `validacio.js`, `validaSollicitud(dades, diesMax = 14)`. **Dependencias:** ninguna función propia ni ayuda del proyecto.

Rechaza una entrada que no sea objeto, los campos `materialId`/`quantitat`/`dies` ausentes, no textuales o vacíos, una cantidad no entera o menor de 1 y días no enteros o fuera de 1 a `diesMax`. `diesMax` también debe ser un entero positivo. Primero comprueba tipo y vacío; después convierte con `Number`. No aceptes el vacío como cero.

Devuelve `{materialId, quantitat, dies}`, con `id` limpio en mayúsculas y `quantitat`/`dies` numéricos. No modifiques la entrada. No compruebes todavía si existe el material o si hay stock.

**Prueba:** botón A con los campos de la página. Resultado inicial MAT-001, 2, 3. En Console: `taller.validaSollicitud({materialId:"MAT-001",quantitat:"1",dies:"8"}, 7)` debe lanzar Error. Prueba también `null`, nombre vacío, cantidad `""`, `"0"`, `"1.5"`, `"abc"` y días `"1"`, `"14"`, `"15"`. Distribución orientativa: 10 min de casos, 40 de código, 15 de comprobación.

## Fase B - Catálogo (55 min)

**Edita:** `cataleg.js`. **Dependencias:** `comprovaMaterial` proporcionada; `cercaMaterial` la haces tú y la reutilizas en `afegeixMaterial`. No depende de A.

- `cercaMaterial(cataleg, id)` recibe un catálogo válido y un identificador exacto. Devuelve el objeto original encontrado o `null`, sin modificar nada. No devuelvas `null` hasta que hayas acabado de buscar.
- `afegeixMaterial(cataleg, material)` valida con `comprovaMaterial`, rechaza un `id` repetido y añade el objeto al mismo array. Devuelve la nueva longitud. Ningún cambio si se produce un error.

**Prueba:** el botón B busca MAT-003 y añade MAT-005 Tauleta, tecnologia, total 2, prestades 0. Esperado: Projector, longitud 5. En Console, crea un catálogo con `const cat = taller.nouCataleg()` y prueba primero/últim/ausente/array vacío, añade dos veces el mismo `id` e introduce `prestades > total`. Después de un error, la longitud no cambia. 10 min de pruebas, 30 de código, 15 de contraste.

## Fase C - Consultas y agregación (90 min)

**Edita:** `consultes.js`. **Dependencias:** ninguna fase previa; `nouCataleg` solo para datos de prueba. Reciben un catálogo válido y no modifican el array ni los objetos.

- `disponibles(cataleg, categoria = "totes")`: usa `filter`; devuelve los materiales con alguna unidad libre y, si se indica categoría, solo los de aquella categoría. Las pruebas usan `totes`/`tecnologia`/`audiovisual`.
- `etiquetes(cataleg)`: usa `map`; devuelve textos exactos como `MAT-001: Portàtil`, en orden.
- `resumCataleg(cataleg)`: usa `reduce` con valor inicial para los totales; devuelve `{materials, unitats, prestades, disponibles}`. `materials` es la longitud, no la suma de unidades.

**Prueba:** botón C. Audiovisual disponible: MAT-003 y MAT-004; todas: MAT-001, MAT-003 y MAT-004. Resumen 4, 21, 8, 13. Con `[]`: listas vacías y cuatro ceros. Añade dos preguntas propias con `some` y `every` y explica `every` sobre `[]`. Si acabas, ordena una copia por disponibilidad sin cambiar el catálogo original. 15 min de elección, 50 de código, 25 de pruebas.

## Fase D - Actualizar sin mutar (65 min)

**Edita:** `actualitzacio.js`, `actualitzaPrestades(cataleg, id, n)`. **Dependencia:** `cercaMaterial` de B, importada. `n` es un número, no texto.

Rechaza un material inexistente y `n` no entero o fuera de 0 a `total`. Devuelve un array nuevo con un objeto nuevo para el material actualitzado. Los materiales sin cambios pueden conservar las referències. No modifiques nunca los datos anteriores, tampoco cuando hay error.

**Prueba:** botón D actualiza MAT-001 a 4. Antes continúa con 3; después tiene 4. Los arrays y los objetos actualizados son diferentes con `!==`. El segundo material puede conservar identidad. Prueba `n` 0, 8, 9, -1, 1.5 e `id` ausente. 10 min de predicción, 35 de código, 20 de pruebas.

## Fase E - Classe Prestec (80 min)

**Edita:** `prestec.js`. **Dependencias:** ninguna fase previa. La clase representa un préstamo concreto; no consulta existencias ni actualiza el catálogo.

- `constructor(materialId, quantitat)`: `id` string no vacío, que se limpia y pasa a mayúsculas; `quantitat` numérica entera ≥ 1. Crea propiedades `materialId`, `quantitat` y `retornades` (0).
- `pendent()`: devuelve `quantitat - retornades`, sin modificar nada.
- `retorna(quantitat = 1)`: exige entero positivo no superior al pendiente; incrementa `retornades` y devuelve el nuevo pendiente. Un error no cambia el estado.
- `estaTancat()`: devuelve `true` cuando pendiente es cero y `false` en caso contrario.

**Prueba:** botón E crea 3 unidades, devuelve 1 y después 2; esperado inicial 3, parcial 2, final 0, cerrado `true`. En Console: `const p = new taller.Prestec("MAT-001", 3)`. Prueba dos instancias, devoluciones 0, -1, 1.5 y demasiado grandes, y una devolución después de cerrar. Las propiedades son públicas en este model: no les reasignes directamente; la protección con camps privats es una ampliación, no un requisito oculto. 15 min de diseño, 45 de código, 20 de pruebas.

## Fase F - Módulos y Strategy (85 min)

**Edita:** `politiques.js` y `servei.js`. **Dependencias:** `validaSollicitud` de A, `cercaMaterial` de B y las tres políticas que completas ahora. Las importaciones y el registro `politiques` están proporcionados.

Cada política recibe una solicitud ja normalizada y devuelve booleano, sin modificar datos:

| Política | Condición |
| --- | --- |
| ordinari | Hasta 7 días |
| aula | Hasta 1 día |
| projecte | Hasta 14 días y como máximo 2 unidades |

`autoritza(cataleg, dades, nomPolitica)` valida datos con A, busca con B, comprueba unidades libres, verifica el nombre propio del registro con `Object.hasOwn` y ejecuta la función seleccionada. Si cualquier condición falla, lanza Error. Devuelve `{materialId, quantitat, dies, politica}`. No reserva, no modifica el catálogo ni crea una instancia de `Prestec`.

**Prueba:** botón F con MAT-001, 2, 3: `ordinari` acepta, `aula` rechaza, `projecte` acepta. MAT-002 con cantidad 1 siempre se rechaza por falta de stock. `projecte` con 3 unidades y 8 días se rechaza. Prueba nombre desconocido y `toString` en Console: error. Comprueba que el catálogo no cambia. Si acabas, añade una política `demostracio` de 2 días al registro y al selector sin cambiar el servicio. 15 min de dependencias, 45 de código, 25 de pruebas.

## Fase G - Probar y documentar (60 min)

**Edita:** `proves.js` y `proves.md`. `provesPropies(t)` recibe el conjunto de funciones del taller y devuelve un array de resultados. Hay un ejemplo mínimo; completa al menos tres pruebas propias (límite, error y secuencia), con `cas`, `esperat`, `obtingut` y `correcte`. El botón G les executa. No hace falta importar otras funciones: son propiedades de `t`.

Intercambia casos con otra pareja. Registra entrada, resultado esperado, obtenido, causa y corrección. Muestra una pausa de depurador y explica una variable que justifique el diagnóstico. Si no encuentras errores, provoca uno controlado en una copia y repáralo. No calcules el esperado con la misma función que pruebas. 15 min de casos, 25 de comprobación y 20 de justificación.

## Qué no hace falta implementar

No hace falta crear una interfaz nueva, persistencia, API de servidor, fechas de calendario ni React en este proyecto. Las fases validan y calculan sobre datos de prueba. No es un sistema real de reservas y no comprueba concurrencia. React tendrá un proyecto separado.

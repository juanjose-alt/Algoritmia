# Rendimiento de Café Origen v0.2

## ¿Qué pasa si el historial crece?

El reporte de clientes recurrentes tardó **82,98 segundos con 100.000 ventas** en la corrida de referencia. Para encontrar el total vendido basta una visita por fila. Para encontrar clientes recurrentes, esta versión compara cada fila con todas las que vienen después. Con 100.000 ventas son **4.999.950.000 parejas**, además de las búsquedas para quitar duplicados.

## Contar antes de cronometrar

Ejecuta `node src/medir.js`. En este experimento, una operación es una visita a una fila, una comparación de importes o una consulta para comprobar si una clave de ciudad ya existe. La consulta de la primera venta cuenta una lectura del índice 0. Contamos esos pasos para comparar crecimientos; una operación medida así puede involucrar varias instrucciones de JavaScript.

| Ventas | Primera venta | Total vendido | Venta mayor | Total por ciudad |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 1 | 100 | 200 | 200 |
| 1.000 | 1 | 1.000 | 2.000 | 2.000 |
| 10.000 | 1 | 10.000 | 20.000 | 20.000 |
| 100.000 | 1 | 100.000 | 200.000 | 200.000 |

Puedes predecir la última fila a partir de la anterior: el índice 0 sigue en el mismo lugar. El total visita diez veces más filas. El máximo y la agrupación también hacen una comparación de negocio en cada visita, de ahí sus 200.000 operaciones.

## Tiempo y memoria por función

Corrida de referencia con Node.js 24.22.3, Linux x64 y semilla 42. `node src/perfil.js` prepara el historial de 10.000 ventas fuera del cronómetro, hace una llamada de calentamiento y mide cinco lotes. La última columna es la mediana del tiempo por llamada. Las funciones cortas se ejecutan varias veces por lote. Las cifras de menos de una milésima de milisegundo son especialmente sensibles al propio cronómetro.

**Cómo leer la tabla.** n es el número de ventas, p el de productos, c el de ciudades y r el de clientes recurrentes. m cuenta coincidencias por ciudad y d por fecha. El espacio incluye el resultado y la memoria temporal, con el arreglo de entrada ya disponible. Un diccionario se analiza suponiendo acceso promedio constante por clave. Para ordenar se usa el modelo de comparación O(p log p) propio de esta estimación en Node. Se mantienen acotadas las longitudes de los textos. Para una ciudad de longitud L, `normalizarCiudad` puede requerir O(L) en tiempo y espacio.

| Función | Qué calcula | Tiempo | Espacio | Por qué | ms por llamada con n = 10.000 |
| --- | --- | --- | --- | --- | ---: |
| `normalizarCiudad` | Preparar una clave | O(1) | O(1) | Recorta y convierte un nombre de longitud acotada. | 0,0000804 |
| `valorVenta` | Valorar una fila | O(1) | O(1) | Una multiplicación. | 0,0000189 |
| `primeraVenta` | Consultar la primera fila | O(1) | O(1) | Lee el índice 0. | 0,0000121 |
| `totalVendido` | Sumar ingresos | O(n) | O(1) | Una visita por fila y un acumulador. | 0,1307 |
| `unidadesVendidas` | Sumar unidades | O(n) | O(1) | Una suma por fila. | 0,0113 |
| `ventaMayor` | Encontrar el mayor importe | O(n) | O(1) | Guarda el importe máximo y la referencia a la fila ganadora. | 0,0360 |
| `ticketPromedio` | Promediar compras válidas | O(n) | O(1) | Suma y cuenta en el mismo ciclo. | 0,0225 |
| `ventasPorCiudad` | Sumar una ciudad con ciclo | O(n) | O(1) | Compara cada ciudad y suma en el momento. | 0,3461 |
| `totalVendidoM` | Sumar ingresos con reduce | O(n) | O(1) | El acumulador es un número. | 0,0917 |
| `unidadesVendidasM` | Sumar unidades con reduce | O(n) | O(1) | Lee una cantidad por fila. | 0,0748 |
| `ventasPorCiudadM` | Filtrar y sumar una ciudad | O(n) | O(m + 1) | El filtro guarda m referencias y la suma vuelve a visitarlas. | 0,4112 |
| `totalPorCiudad` | Agrupar ingresos | O(n) | O(c + 1) | Un recorrido y una entrada por ciudad. | 0,9813 |
| `unidadesPorProducto` | Agrupar unidades | O(n) | O(p + 1) | Un recorrido y una entrada por producto. | 0,3323 |
| `rankingProductosPorValor` | Ordenar productos por ingreso | O(n + p log p) | O(p + 1) | Agrupa en n pasos y ordena p pares antes de tomar k. | 0,4185 |
| `topProductosPorValor` | Obtener los nombres del top | O(n + p log p) | O(p + 1) | Reutiliza el ranking y lee como máximo p nombres. | 0,3484 |
| `ventasDelDia` | Filtrar una fecha | O(n) | O(d + 1) | Comprueba cada fila y conserva las d coincidencias. | 0,1378 |
| `clientesRecurrentes` | Listar clientes que repiten | Θ(n²) pares; O(n³) en el peor caso | O(r + 1) | Compara cada pareja y busca los repetidos en una lista de hasta r códigos. | 571,8586 |
| `totalCiudadCadena` | Sumar con cuatro etapas | O(n) | O(n) | Crea tres arreglos y el primero contiene n registros copiados. | 1,2054 |
| `totalCiudadUnaPasada` | Sumar sin listas intermedias | O(n) | O(1) | Llama al ciclo de ventasPorCiudad. | 0,3449 |

### Una ciudad, dos caminos

Con 10.000 ventas y semilla 42, hay **2.553** filas de Medellín. Ambas versiones dan **489.561.000 COP**.

| Etapa de `totalCiudadCadena` | Filas visitadas | Resultado de la etapa |
| --- | ---: | --- |
| `map` para normalizar | 10.000 | Un arreglo con 10.000 copias de los registros |
| `filter` por ciudad | 10.000 | Un arreglo con 2.553 referencias |
| `map` de importes | 2.553 | Un arreglo con 2.553 números |
| `reduce` para sumar | 2.553 | Un número |

Son 25.106 visitas y tres arreglos intermedios. En general, 2n + 2m visitas, con un máximo de 4n. El ciclo de `totalCiudadUnaPasada` hace 10.000 visitas y guarda un acumulador. Elegimos ese ciclo para consultar una sola ciudad. En ambos casos el tiempo crece linealmente, pero el ciclo necesita menos memoria.

### Clientes recurrentes y el costo de buscar duplicados

Con las primeras cinco filas, el bucle interior hace 4 + 3 + 2 + 1 = 10 comparaciones. Para n filas son n(n − 1)/2 pares. En el primer recorrido C01 coincide con el cliente de la fila 4. La consulta agrega ese código una sola vez.

| Ventas | Pares | Mediana de tres ejecuciones (ms) | Factor observado al duplicar n |
| ---: | ---: | ---: | ---: |
| 1.000 | 499.500 | 4,434 | — |
| 2.000 | 1.999.000 | 22,658 | 5,11× |
| 4.000 | 7.998.000 | 77,268 | 3,41× |
| 8.000 | 31.996.000 | 421,534 | 5,46× |
| 16.000 | 127.992.000 | 1.732,135 | 4,11× |

`node src/medir-recurrentes.js` reproduce la serie. `console.time` muestra el tiempo del bloque completo de tres ejecuciones. La tabla muestra la mediana de las tres llamadas medidas con `performance.now()`. Al duplicar n, el número de pares crece aproximadamente cuatro veces. El tiempo observado varía entre corridas.

Cuando coinciden dos clientes, `includes` puede recorrer hasta r posiciones. Imagina que la primera mitad del historial contiene parejas de clientes distintos y la segunda mitad está formada por compras de un mismo cliente nuevo. Su código queda al final de una lista larga. Una cantidad cuadrática de parejas puede acabar buscando ese código en toda la lista. Por eso la función puede llegar a Θ(n³) en el peor caso, aunque siempre recorra un número cuadrático de parejas.

## Proyección a un millón de ventas

Para clientes recurrentes se tomó la mediana de **1,732135 s con 16.000 ventas**. Si se mantiene un crecimiento cuadrático parecido, se estima 1,732135 × (100.000 / 16.000)² ≈ **67,66 s** para 100.000. Como la estimación fue inferior a dos minutos, se ejecutó `node src/medir-recurrentes.js --hasta-100000`. Una consulta real tardó **82,98 s**. Con la misma base, para un millón se estiman **6.766,15 s**, cerca de **1 h 53 min**. Esa última cifra es una extrapolación.

Para las demás consultas, el modelo conserva las cuatro ciudades, los cinco productos y proporciones de coincidencias similares a las de la muestra. Al pasar de 10.000 a 1.000.000 de filas se multiplica por 100 el tiempo lineal observado. Los rankings también usan ese factor porque el catálogo de este generador es fijo. Si crece el catálogo, hay que incluir el costo de ordenar p productos. Las consultas de costo constante conservan su tiempo de referencia.

| Consulta | Tiempo estimado para n = 1.000.000 |
| --- | ---: |
| `normalizarCiudad` | < 0,001 ms |
| `valorVenta` | < 0,001 ms |
| `primeraVenta` | < 0,001 ms |
| `totalVendido` | 13,07 ms |
| `unidadesVendidas` | 1,13 ms |
| `ventaMayor` | 3,60 ms |
| `ticketPromedio` | 2,25 ms |
| `ventasPorCiudad` | 34,61 ms |
| `totalVendidoM` | 9,17 ms |
| `unidadesVendidasM` | 7,48 ms |
| `ventasPorCiudadM` | 41,12 ms |
| `totalPorCiudad` | 98,13 ms |
| `unidadesPorProducto` | 33,23 ms |
| `rankingProductosPorValor` | 41,85 ms |
| `topProductosPorValor` | 34,84 ms |
| `ventasDelDia` | 13,78 ms |
| `clientesRecurrentes` | 6.766,15 s |
| `totalCiudadCadena` | 120,54 ms |
| `totalCiudadUnaPasada` | 34,49 ms |

## Riesgos y plan de optimización

1. **Clientes recurrentes.** Es el primer reporte que interrumpiría el trabajo de la tienda. Compara clientes que ya había comparado y vuelve a recorrer la lista de recurrentes. Para el día 3, la idea es recordar qué códigos han aparecido mientras se leen las ventas y evitar que un cliente entre dos veces en la respuesta. La versión actual queda disponible como referencia.
2. **Cadenas y filtros que materializan resultados.** La cadena por ciudad copia todo el historial. Los filtros por ciudad y por fecha también reservan espacio según cuántas filas coincidan. Si la consulta solo pide una suma, ya está disponible la versión de una pasada.
3. **Rankings y agrupaciones.** Con el catálogo de prueba caben en pocos grupos. Un catálogo mayor exige guardar más totales y ordenar más productos para responder un top.
4. **Totales, máximo y consultas directas.** Los indicadores con acumuladores solo guardan unos pocos valores. La primera venta requiere una lectura incluso con un historial grande.

**Punto de comparación para el MiniReto 9.** En la muestra, la versión actual devuelve C01, C02 y C03. Una futura versión debe identificar los mismos códigos. Si cambia el orden en que los encuentra, compara copias ordenadas de sus resultados.

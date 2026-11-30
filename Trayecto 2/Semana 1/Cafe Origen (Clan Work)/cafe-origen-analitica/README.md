<img src="docs/riwi-logo.png" alt="Riwi" width="135">

# Café Origen · Analítica de ventas v0.2

**Semana 1, días 1 y 2 · Algoritmia 2.** Este proyecto responde preguntas sobre las ventas de una tostadora de café. Trabajas con doce registros para entender los cálculos. Luego generas miles de ventas para descubrir cuál de los reportes empieza a tardar demasiado.

La [Guía de Algoritmia 2 · Semanas 1 y 2](Guia_Algoritmia_Semanas_1_y_2.pdf) acompaña los seis días de Moodle. En el índice puedes saltar al día que estés trabajando. El código de esta carpeta corresponde al cierre de la semana 1, día 2.

## Abre el proyecto y comprueba tu copia

1. Extrae el ZIP. En VS Code, abre la carpeta `cafe-origen-analitica`, donde está este README.
2. Abre **Terminal → Nueva terminal**. Ejecuta `node --version`. El proyecto se probó con Node.js 24.22.3. Usa Node.js 24 para seguir la guía. Todos los módulos vienen con Node.
3. Ejecuta el reporte y luego las verificaciones.

```sh
node src/reporte.js
node src/verificar.js
```

También puedes usar `npm start` para el reporte y `npm test` para las verificaciones, sin instalar paquetes.

Deberías ver **985.000 COP** en ventas, **21 unidades** y un **ticket promedio de 89.545 COP**. La venta de mayor valor es la **n.º 10**, por **168.000 COP**. El verificador imprime `OK` por caso. Si cambias una función y aparece `DIFERENTE`, la línea te dice qué resultado revisar. Si Node indica que no encuentra `src/reporte.js`, comprueba que el README y la carpeta `src` estén juntos en la carpeta abierta.

## Por dónde leer el código

| MiniReto | Dónde trabajar | Qué puedes comprobar |
| --- | --- | --- |
| 1 · Leer la muestra | [datos.js](src/datos.js) y [explorar.js](src/explorar.js) | Con `node src/explorar.js` verás las 12 filas. La del índice 4 vende Sierra 500 g. |
| 2 · Calcular con ciclos | [analitica.js](src/analitica.js) | Sigue `valorVenta`, `totalVendido` y `ticketPromedio`. ¿Qué pasa con la fila 8? |
| 3 · Agrupar y ordenar | [analitica.js](src/analitica.js) y [verificar.js](src/verificar.js) | La `M` final identifica la versión con métodos de arreglo. El verificador la compara con el ciclo. |
| 4 · Leer el reporte | [reporte.js](src/reporte.js) | Compara el ranking por unidades con el top por ingresos. Nariño queda de segundo por unidades y fuera del top 3 por ingresos. |
| 5 · Contar operaciones | [generador.js](src/generador.js) y [medir.js](src/medir.js) | Ejecuta `node src/medir.js`. Observa qué columnas cambian cuando n se multiplica por diez. |
| 6 · Medir clientes recurrentes | [medir-recurrentes.js](src/medir-recurrentes.js) | Ejecuta `node src/medir-recurrentes.js`. Compara el número de pares y el tiempo para cada tamaño. |
| 7 · Comparar uso de memoria | [analitica.js](src/analitica.js) | Busca `totalCiudadCadena` y `totalCiudadUnaPasada`. La prueba con 10.000 ventas exige que den el mismo ingreso. |
| 8 · Interpretar resultados | [RENDIMIENTO.md](RENDIMIENTO.md) y [perfil.js](src/perfil.js) | El informe separa tiempos medidos y estimados. Con `node src/perfil.js` puedes repetir la medición de cada función en tu equipo. |

## Sigue una compra desde el registro hasta el reporte

La primera fila tiene `cantidad: 2` y `precio: 42000`. El precio es por unidad, así que `valorVenta` devuelve 84.000. Al consultar Medellín, el motor encuentra otras tres ventas de la misma ciudad. En la fila 5 viene escrita como `medellín`; la función `normalizarCiudad` hace que todas sumen en la misma clave. El total de la ciudad llega a **356.000 COP**.

Para probarlo por partes, escribe `node` en la terminal y pega estas líneas en la consola interactiva. Escribe `.exit` para salir.

```js
const { ventas } = require("./src/datos");
const { valorVenta, totalPorCiudad, ticketPromedio, ventasDelDia } = require("./src/analitica");

valorVenta(ventas[0])                         // 84000
totalPorCiudad(ventas)["medellín"]             // 356000
const jueves = ventasDelDia(ventas, "2026-09-04");
jueves.map(venta => venta.cantidad)           // [1, 0]
ticketPromedio(jueves)                        // 120000
```

Ese jueves hay dos registros y una sola compra con cantidad positiva. El ingreso de ambas filas suma 120.000 COP. Dividirlo entre una compra explica por qué el ticket de ese día también es de 120.000 COP. Si quieres seguir la ejecución línea por línea, pon un punto de interrupción dentro de `ticketPromedio` y ejecuta `src/reporte.js` desde el depurador de Node en VS Code.

## Retomar desde el día 3

Abre `clientesRecurrentes` en [analitica.js](src/analitica.js). Con las doce ventas devuelve `["C01", "C02", "C03"]`. Conserva esa versión para comparar tus cambios. El MiniReto 9 empieza por conseguir los mismos clientes con menos comparaciones. Puedes empezar probando estos dos casos: un mismo cliente que aparece tres veces y dos clientes que solo aparecen una vez cada uno.

En [bitacora.md](bitacora.md) tienes una ficha breve y dos ejemplos ficticios de uso de IA. La sección **Mi registro** queda para tus consultas.

El historial local de Git contiene un commit por MiniReto y las etiquetas `v0.1` y `v0.2`. Puedes consultar los cambios con `git log --oneline --reverse` o comparar los dos días con `git diff v0.1 v0.2 -- src/analitica.js`. Si vas a continuar en equipo, conecta este proyecto al repositorio de tu grupo.

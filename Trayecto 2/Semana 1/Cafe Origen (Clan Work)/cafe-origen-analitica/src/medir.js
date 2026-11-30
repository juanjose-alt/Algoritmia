const { generarVentas, azarConSemilla } = require("./generador");
const { primeraVenta, totalVendido, ventaMayor, totalPorCiudad } = require("./analitica");

/**
 * Aísla el contador de una llamada. Cada operación es un acceso a una fila
 * o la comparación de importes / consulta de clave descrita en RENDIMIENTO.md.
 * @param {Function} consulta Función de análisis que acepta (ventas, contador).
 * @param {import("./datos").Venta[]} ventas Datos para esta medición.
 * @returns {number} Visitas más comparaciones.
 */
function contar(consulta, ventas) {
  const contador = { visitas: 0, comparaciones: 0 };
  consulta(ventas, contador);
  return contador.visitas + contador.comparaciones;
}

const filas = [];
for (const n of [100, 1000, 10000, 100000]) {
  const ventas = generarVentas(n, azarConSemilla());
  filas.push({
    n,
    primeraVenta: contar(primeraVenta, ventas),
    totalVendido: contar(totalVendido, ventas),
    ventaMayor: contar(ventaMayor, ventas),
    totalPorCiudad: contar(totalPorCiudad, ventas),
  });
}
console.table(filas);

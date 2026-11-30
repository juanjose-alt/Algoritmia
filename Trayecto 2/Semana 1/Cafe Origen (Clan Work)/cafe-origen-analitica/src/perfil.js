const { performance } = require("node:perf_hooks");
const a = require("./analitica");
const { generarVentas, azarConSemilla } = require("./generador");

// Un mismo historial permite comparar tiempos sin incluir el costo de generarlo.
const ventas = generarVentas(10000, azarConSemilla());
const ciudad = "Medellín";
const fecha = "2026-09-04";
const consultas = [
  ["normalizarCiudad", () => a.normalizarCiudad(ciudad), 10000],
  ["valorVenta", () => a.valorVenta(ventas[0]), 10000],
  ["primeraVenta", () => a.primeraVenta(ventas), 10000],
  ["totalVendido", () => a.totalVendido(ventas), 30],
  ["unidadesVendidas", () => a.unidadesVendidas(ventas), 30],
  ["ventaMayor", () => a.ventaMayor(ventas), 30],
  ["ticketPromedio", () => a.ticketPromedio(ventas), 30],
  ["ventasPorCiudad", () => a.ventasPorCiudad(ventas, ciudad), 30],
  ["totalVendidoM", () => a.totalVendidoM(ventas), 30],
  ["unidadesVendidasM", () => a.unidadesVendidasM(ventas), 30],
  ["ventasPorCiudadM", () => a.ventasPorCiudadM(ventas, ciudad), 30],
  ["totalPorCiudad", () => a.totalPorCiudad(ventas), 30],
  ["unidadesPorProducto", () => a.unidadesPorProducto(ventas), 30],
  ["rankingProductosPorValor", () => a.rankingProductosPorValor(ventas, 3), 30],
  ["topProductosPorValor", () => a.topProductosPorValor(ventas, 3), 30],
  ["ventasDelDia", () => a.ventasDelDia(ventas, fecha), 30],
  ["clientesRecurrentes", () => a.clientesRecurrentes(ventas), 1],
  ["totalCiudadCadena", () => a.totalCiudadCadena(ventas, ciudad), 30],
  ["totalCiudadUnaPasada", () => a.totalCiudadUnaPasada(ventas, ciudad), 30],
];

/**
 * Una muestra es el promedio por llamada de un lote. Se conserva la mediana
 * de cinco lotes para reducir el peso de una pausa aislada del equipo.
 * @param {() => unknown} ejecutar Consulta sin argumentos, con el historial preparado.
 * @param {number} llamadas Ejecuciones de la consulta por lote.
 * @returns {number} Milisegundos por llamada.
 */
function medirConsulta(ejecutar, llamadas) {
  ejecutar();
  const muestras = [];
  for (let lote = 0; lote < 5; lote++) {
    let resultado;
    const inicio = performance.now();
    for (let i = 0; i < llamadas; i++) {
      resultado = ejecutar();
    }
    muestras.push((performance.now() - inicio) / llamadas);
    if (resultado === undefined) throw new Error("Una consulta devolvió undefined.");
  }
  muestras.sort((a, b) => a - b);
  return muestras[2];
}

const filas = consultas.map(([funcion, ejecutar, llamadas]) => ({
  funcion,
  llamadasPorLote: llamadas,
  msPorLlamada: Number(medirConsulta(ejecutar, llamadas).toFixed(7)),
}));
console.table(filas);

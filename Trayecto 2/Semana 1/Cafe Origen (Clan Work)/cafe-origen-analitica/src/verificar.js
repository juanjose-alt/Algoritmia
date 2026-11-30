const assert = require("node:assert/strict");
const { ventas } = require("./datos");
const a = require("./analitica");

/**
 * Compara tipos, valores y estructuras. Un fallo deja el proceso con código 1.
 * @param {string} caso Nombre que verá quien ejecute el verificador.
 * @param {unknown} obtenido Resultado del motor.
 * @param {unknown} esperado Resultado de referencia.
 */
function comprobar(caso, obtenido, esperado) {
  try {
    assert.deepStrictEqual(obtenido, esperado);
    console.log("OK", caso);
  } catch (error) {
    console.error("DIFERENTE", caso, "\n", error.message);
    process.exitCode = 1;
  }
}

const original = structuredClone(ventas);
for (const [nombre, muestra] of [["12 filas", ventas], ["1 fila", [ventas[0]]], ["vacío", []]]) {
  comprobar("Total, ciclo y método · " + nombre, a.totalVendido(muestra), a.totalVendidoM(muestra));
  comprobar("Unidades, ciclo y método · " + nombre, a.unidadesVendidas(muestra), a.unidadesVendidasM(muestra));
  comprobar("Ciudad, ciclo y método · " + nombre, a.ventasPorCiudad(muestra, " MEDELLÍN "), a.ventasPorCiudadM(muestra, " MEDELLÍN "));
}
comprobar("Valor de la primera fila", a.valorVenta(ventas[0]), 84000);
comprobar("Total de la muestra", a.totalVendido(ventas), 985000);
comprobar("Unidades de la muestra", a.unidadesVendidas(ventas), 21);
comprobar("Venta mayor", a.ventaMayor(ventas), ventas[9]);
comprobar("Ticket de once compras", a.ticketPromedio(ventas), 985000 / 11);
comprobar("Mayor de un arreglo vacío", a.ventaMayor([]), null);
comprobar("Ticket vacío", a.ticketPromedio([]), 0);
comprobar("Venta mayor única", a.ventaMayor([ventas[0]]), ventas[0]);
comprobar("Ticket de una sola compra", a.ticketPromedio([ventas[0]]), 84000);
comprobar("Ticket con cantidad cero", a.ticketPromedio([ventas[7]]), 0);
comprobar("Total de los tres primeros registros", a.totalVendido(ventas.slice(0, 3)), 205000);
comprobar("Importe por ciudad", { ...a.totalPorCiudad(ventas) }, {
  "medellín": 356000, "bogotá": 276000, "cali": 185000, "pereira": 168000,
});
comprobar("Agrupación por unidades", { ...a.unidadesPorProducto(ventas) }, {
  "Origen Huila 500 g": 7, "Origen Nariño 250 g": 6, "Prensa francesa": 2,
  "Origen Sierra 500 g": 5, "Molino manual": 1,
});
comprobar("Top 3 por ingresos", a.topProductosPorValor(ventas, 3),
  ["Origen Huila 500 g", "Origen Sierra 500 g", "Prensa francesa"]);
comprobar("Top con cero puestos", a.topProductosPorValor(ventas, 0), []);
comprobar("Top sin registros", a.topProductosPorValor([], 3), []);
comprobar("Top mayor que el catálogo", a.topProductosPorValor(ventas, 20).length, 5);
comprobar("Los análisis respetan el historial original", ventas, original);

const bogota = [{ ...ventas[1], ciudad: "Bogotá" }, { ...ventas[5], ciudad: " Bogotá " }];
comprobar("Bogotá con espacios forma un solo grupo", { ...a.totalPorCiudad(bogota) }, { "bogotá": 78000 });
comprobar("Consulta de ciudad ausente", a.ventasPorCiudad(ventas, "Manizales"), 0);
comprobar("Un día sin ventas devuelve []", a.ventasDelDia(ventas, "2026-09-07"), []);
comprobar("Ticket de un día sin ventas", a.ticketPromedio(a.ventasDelDia(ventas, "2026-09-07")), 0);
comprobar("Traza del 4 de septiembre", a.ticketPromedio(a.ventasDelDia(ventas, "2026-09-04")), 120000);

comprobar("Clientes recurrentes de la muestra", a.clientesRecurrentes(ventas), ["C01", "C02", "C03"]);
comprobar("Recurrentes con una fila", a.clientesRecurrentes([ventas[0]]), []);
comprobar("Recurrentes sin historial", a.clientesRecurrentes([]), []);
comprobar("Tres registros del mismo cliente dan un solo código",
  a.clientesRecurrentes([ventas[0], ventas[3], ventas[10]]), ["C01"]);

const { generarVentas, azarConSemilla } = require("./generador");
const casosRecurrentes = [
  ["muestra", ventas, ["C01", "C02", "C03"]],
  ["sin ventas", [], []],
  ["una venta", [{ cliente: "C01" }], []],
  ["tres compras del mismo cliente", [{ cliente: "C01" }, { cliente: "C01" }, { cliente: "C01" }], ["C01"]],
  ["dos clientes sin repetir", [{ cliente: "C01" }, { cliente: "C02" }], []],
  ["clientes descubiertos en distinto orden", [{ cliente: "C01" }, { cliente: "C02" }, { cliente: "C02" }, { cliente: "C01" }], ["C01", "C02"]],
];
for (const [nombre, consulta] of [["Set", a.clientesRecurrentesSet], ["Map", a.clientesRecurrentesMap]]) {
  for (const [caso, muestra, esperado] of casosRecurrentes) {
    comprobar(`Recurrentes con ${nombre} · ${caso}`, [...consulta(muestra)].sort(), esperado);
  }
}
comprobar("Conteo de compras por cliente", a.comprasPorCliente([
  { cliente: "C01" }, { cliente: "C02" }, { cliente: "C01" },
]), new Map([["C01", 2], ["C02", 1]]));

const ventasComparacion = generarVentas(5000, azarConSemilla());
const recurrentesOriginal = [...a.clientesRecurrentes(ventasComparacion)].sort();
comprobar("Recurrentes Set y original · 5.000 ventas", [...a.clientesRecurrentesSet(ventasComparacion)].sort(), recurrentesOriginal);
comprobar("Recurrentes Map y original · 5.000 ventas", [...a.clientesRecurrentesMap(ventasComparacion)].sort(), recurrentesOriginal);

const sinteticas = generarVentas(10000, azarConSemilla());
const ciudadPrueba = "Medellín";
comprobar("Ciudad por cadena y una pasada con 10.000 ventas",
  a.totalCiudadCadena(sinteticas, ciudadPrueba), a.totalCiudadUnaPasada(sinteticas, ciudadPrueba));
comprobar("La cadena devuelve el total de Medellín en la muestra", a.totalCiudadCadena(ventas, " MEDELLÍN "), 356000);
comprobar("La cadena sin coincidencias", a.totalCiudadCadena(ventas, "Lima"), 0);
comprobar("Una pasada sin filas", a.totalCiudadUnaPasada([], "Cali"), 0);
comprobar("Generar cero filas", generarVentas(0), []);
comprobar("Una sola venta generada", generarVentas(1, azarConSemilla())[0].cliente, "C01");
comprobar("Tamaño solicitado", sinteticas.length, 10000);
comprobar("Dos series con la misma semilla", generarVentas(10, azarConSemilla()), generarVentas(10, azarConSemilla()));
comprobar("El generador respeta el rango de cantidades", sinteticas.every(v => v.cantidad >= 1 && v.cantidad <= 5), true);
comprobar("Primera venta del historial", a.primeraVenta(ventas), ventas[0]);
comprobar("Primera venta sin historial", a.primeraVenta([]), null);
for (const [consulta, resultado, visitas, comparaciones] of [
  [a.primeraVenta, ventas[0], 1, 0],
  [a.totalVendido, 985000, 12, 0],
  [a.ventaMayor, ventas[9], 12, 12],
  [a.totalPorCiudad, a.totalPorCiudad(ventas), 12, 12],
]) {
  const contador = { visitas: 0, comparaciones: 0 };
  comprobar(consulta.name + " · resultado al contar", consulta(ventas, contador), resultado);
  comprobar(consulta.name + " · visitas y comparaciones", contador, { visitas, comparaciones });
}
comprobar("El empate de importe conserva la primera fila", a.ventaMayor([ventas[0], { ...ventas[0], id: 20 }]), ventas[0]);
comprobar("Los datos originales se conservan al cerrar todas las pruebas", ventas, original);

const catalogo = [
  { producto: "Origen Huila 500 g", precio: 42000 },
  { producto: "Origen Nariño 250 g", precio: 26000 },
  { producto: "Prensa francesa", precio: 95000 },
  { producto: "Origen Sierra 500 g", precio: 45000 },
  { producto: "Molino manual", precio: 120000 },
];
const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

/**
 * Genera ventas de prueba. Pasar la misma fuente de azar recién inicializada
 * permite que dos algoritmos trabajen con historiales idénticos.
 * @param {number} n Cantidad entera de registros, desde cero.
 * @param {() => number} [azar=Math.random] Función que devuelve un número en [0, 1).
 * @returns {import("./datos").Venta[]} Historial nuevo con id consecutivo y cantidades de 1 a 5.
 */
function generarVentas(n, azar = Math.random) {
  if (!Number.isSafeInteger(n) || n < 0) {
    throw new RangeError("n debe ser un entero mayor o igual a cero.");
  }
  const ventas = [];
  const cantidadClientes = Math.max(1, Math.floor(n / 3));
  for (let i = 0; i < n; i++) {
    const articulo = catalogo[Math.floor(azar() * catalogo.length)];
    const ciudad = ciudades[Math.floor(azar() * ciudades.length)];
    const numeroCliente = 1 + Math.floor(azar() * cantidadClientes);
    const dia = 1 + (i % 30);
    ventas.push({
      id: i + 1,
      fecha: "2026-09-" + String(dia).padStart(2, "0"),
      cliente: "C" + String(numeroCliente).padStart(2, "0"),
      producto: articulo.producto,
      ciudad,
      cantidad: 1 + Math.floor(azar() * 5),
      precio: articulo.precio,
    });
  }
  return ventas;
}

/**
 * Crea una fuente de azar repetible para las mediciones de clase (Park–Miller).
 * @param {number} [semilla=42] Entero entre 1 y 2147483646.
 * @returns {() => number} Función que entrega el siguiente número de la secuencia en [0, 1).
 */
function azarConSemilla(semilla = 42) {
  if (!Number.isInteger(semilla) || semilla < 1 || semilla >= 2147483647) {
    throw new RangeError("La semilla debe estar entre 1 y 2147483646.");
  }
  let estado = semilla;
  return function siguiente() {
    estado = (estado * 16807) % 2147483647;
    return (estado - 1) / 2147483646;
  };
}

module.exports = { generarVentas, azarConSemilla };

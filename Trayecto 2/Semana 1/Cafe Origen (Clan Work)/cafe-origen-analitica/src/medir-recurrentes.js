const { generarVentas, azarConSemilla } = require("./generador");
const {
  clientesRecurrentes,
  clientesRecurrentesSet,
  clientesRecurrentesMap,
} = require("./analitica");

for (const cantidad of [1000, 10000, 100000]) {
  // Generamos una sola lista para que las funciones usen los mismos datos.
  const ventas = generarVentas(cantidad, azarConSemilla());
  console.log("\nVentas:", cantidad);

  // Limitamos la versión original porque compara pares de ventas.
  if (cantidad <= 10000) {
    console.time("Original");
    clientesRecurrentes(ventas);
    console.timeEnd("Original");
  } else {
    console.log("Original: no medida para este tamaño");
  }

  console.time("Set");
  clientesRecurrentesSet(ventas);
  console.timeEnd("Set");

  console.time("Map");
  clientesRecurrentesMap(ventas);
  console.timeEnd("Map");
}

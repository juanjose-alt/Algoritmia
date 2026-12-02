const {
  catalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
} = require('../Catalogo');

console.log("=== PRUEBAS DE BÚSQUEDAS, RUTAS Y PAQUETES ===");

// 1. Pruebas de buscarServicio
console.log("\n--- buscarServicio ---");
console.log("Buscar 'Rabia' (Primer nivel):", buscarServicio(catalogo, "Rabia"));
console.log("Buscar 'Gata' (Nivel profundo):", buscarServicio(catalogo, "Gata"));
console.log("Buscar 'Peluquería' (Inexistente):", buscarServicio(catalogo, "Peluquería"));

// 2. Pruebas de rutaDeServicio
console.log("\n--- rutaDeServicio ---");
console.log("Ruta de 'Gata':", rutaDeServicio(catalogo, "Gata")); 
// Debe retornar: ["Patitas", "Cirugías", "Esterilización", "Gata"]
console.log("Ruta de 'Peluquería':", rutaDeServicio(catalogo, "Peluquería")); 
// Debe retornar: null

// 3. Pruebas de precioPaquete
console.log("\n--- precioPaquete ---");
const precioCirugias = precioPaquete(catalogo.subcategorias[1]); // Cirugías
console.log(`Precio paquete 'Cirugías' (con 10% descuento): $${precioCirugias.toLocaleString()}`); 
// Debe retornar 702000 (780000 - 10%)

// 4. Pruebas de serviciosEnRango
console.log("\n--- serviciosEnRango ($80.000 - $150.000) ---");
const enRango = serviciosEnRango(catalogo, 80000, 150000);
enRango.forEach(s => {
  console.log(`- ${s.nombre}: $${s.precio.toLocaleString()} (${s.categoria})`);
});

console.log("=== FIN DE PRUEBAS ===");
// pruebas/lista-recursiva.js

const ListaEnlazada = require('../ListaEnlazada');

console.log("=== PRUEBAS DE MÉTODOS RECURSIVOS EN LISTA ENLAZADA ===");

const lista = new ListaEnlazada();

// Insertar atenciones de Lola, Toby y Mía con costos
lista.agregarAlFinal({ motivo: "Vacunación", costo: 85000 });
lista.agregarAlFinal({ motivo: "Control de peso", costo: 40000 });
lista.agregarAlFinal({ motivo: "Limpieza dental", costo: 150000 });

// 1. Probar tamaño recursivo
console.log("\n1. Tamaño recursivo:", lista.tamanioRecursivo()); // Debe ser 3

// 2. Probar costo total recursivo
console.log("2. Costo total recursivo: $" + lista.costoTotalRecursivo().toLocaleString()); // Debe ser 275000

// 3. Probar búsqueda recursiva (ej: buscar atención con costo 40000)
const encontrada = lista.buscarRecursivo(d => d.costo === 40000);
console.log("3. Búsqueda recursiva (Costo $40.000):", encontrada);

// 4. Probar imprimir al revés
console.log("\n4. Historial impreso al revés (de más reciente a más antigua):");
lista.imprimirAlReves();

// 5. Prueba de estrés: 100.000 atenciones y desbordamiento de pila
console.log("\n5. Iniciando prueba de estrés con 100.000 nodos (Recursión)...");
const listaGigante = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  listaGigante.agregarAlFinal({ id: i });
}

try {
  console.log("Ejecutando tamanioRecursivo() con 100k nodos...");
  const tamGigante = listaGigante.tamanioRecursivo();
  console.log("Tamaño:", tamGigante);
} catch (error) {
  console.error("¡Se atrapó el error esperado por desbordamiento de pila!");
  console.error(error.message);
}

console.log("=== FIN DE PRUEBAS ===");
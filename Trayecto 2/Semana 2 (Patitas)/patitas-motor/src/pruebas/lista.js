// pruebas/lista.js

const ListaEnlazada = require('../ListaEnlazada');

console.log("=== INICIO DE PRUEBAS: LISTA ENLAZADA ===");

// Caso 1: Agregar al inicio con lista vacía
let lista1 = new ListaEnlazada();
lista1.agregarAlInicio({ motivo: "Vacunación inicial" });
console.log("Caso 1 (Inicio en lista vacía):", lista1.aArreglo());
console.log("  -> ¿Cabeza y cola son iguales?:", lista1.cabeza === lista1.cola);
console.log("  -> Tamaño:", lista1.obtenerTamanio());

// Caso 2: Agregar al final con lista vacía
let lista2 = new ListaEnlazada();
lista2.agregarAlFinal({ motivo: "Urgencia por herida" });
console.log("Caso 2 (Final en lista vacía):", lista2.aArreglo());
console.log("  -> ¿Cabeza y cola son iguales?:", lista2.cabeza === lista2.cola);
console.log("  -> Tamaño:", lista2.obtenerTamanio());

// Caso 3: Agregar al inicio con 1 nodo existente
let lista3 = new ListaEnlazada();
lista3.agregarAlFinal({ motivo: "Control de peso" });
lista3.agregarAlInicio({ motivo: "Desparasitación previa" });
console.log("Caso 3 (Inicio con 1 nodo existente):", lista3.aArreglo());
console.log("  -> Tamaño:", lista3.obtenerTamanio());

// Caso 4: Agregar al final con 1 nodo existente
let lista4 = new ListaEnlazada();
lista4.agregarAlInicio({ motivo: "Consulta general" });
lista4.agregarAlFinal({ motivo: "Limpieza dental" });
console.log("Caso 4 (Final con 1 nodo existente):", lista4.aArreglo());
console.log("  -> Tamaño:", lista4.obtenerTamanio());

// Caso 5: Agregar al inicio con varios nodos
let lista5 = new ListaEnlazada();
lista5.agregarAlFinal({ motivo: "Atención 2" });
lista5.agregarAlFinal({ motivo: "Atención 3" });
lista5.agregarAlInicio({ motivo: "Atención 1 (antigua digitalizada)" });
console.log("Caso 5 (Inicio con varios nodos):", lista5.aArreglo());
console.log("  -> Tamaño:", lista5.obtenerTamanio());

// Caso 6: Agregar al final con varios nodos
let lista6 = new ListaEnlazada();
lista6.agregarAlFinal({ motivo: "Atención 1" });
lista6.agregarAlFinal({ motivo: "Atención 2" });
lista6.agregarAlFinal({ motivo: "Atención 3 (más reciente)" });
console.log("Caso 6 (Final con varios nodos):", lista6.aArreglo());
console.log("  -> Tamaño:", lista6.obtenerTamanio());

console.log("=== FIN DE PRUEBAS EXITOSO ===");
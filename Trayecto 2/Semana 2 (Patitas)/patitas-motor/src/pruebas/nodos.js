// pruebas/nodos.js

const Nodo = require('../Nodo');

// 1. Atenciones médicas para Lola (gata de 4 años)
const atencion1 = {
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000
};

const atencion2 = {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000
};

const atencion3 = {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000
};

// 2. Crear los nodos envolviendo cada atención
const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

// 3. Enlazar manualmente los nodos en orden cronológico
nodo1.siguiente = nodo2; // nodo1 apunta a nodo2
nodo2.siguiente = nodo3; // nodo2 apunta a nodo3
// nodo3.siguiente se mantiene en null por defecto

// Definir la referencia al primer nodo (cabeza)
let cabeza = nodo1;

console.log("--- RECORRIDO DEL HISTORIAL MÉDICO DE LOLA ---");

// 4. Recorrer la cadena con un ciclo while
let actual = cabeza;
while (actual !== null) {
  console.log(`Fecha: ${actual.dato.fecha} | Motivo: ${actual.dato.motivo} | Vet: ${actual.dato.veterinario} | Costo: $${actual.dato.costo.toLocaleString()}`);
  actual = actual.siguiente; // Avanza al siguiente nodo
}

// 5. Calcular con otro recorrido el costo total del historial
let costoTotal = 0;
let actualCosto = cabeza;

while (actualCosto !== null) {
  costoTotal += actualCosto.dato.costo;
  actualCosto = actualCosto.siguiente;
}

console.log(`Costo total del historial: $${costoTotal.toLocaleString()}`);
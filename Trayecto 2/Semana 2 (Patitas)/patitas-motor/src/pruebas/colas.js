
const Cola = require('../Cola');

console.log("=== PRUEBAS DE LA COLA (PATITAS) ===");

const clinicaCola = new Cola();

// 1. Crear 5 turnos de prueba
const turnos = [
  { mascota: "Lola", tutor: "Carlos", horaLlegada: "08:00", motivo: "Vacunación" },
  { mascota: "Toby", tutor: "Ana", horaLlegada: "08:15", motivo: "Control de peso" },
  { mascota: "Mía", tutor: "Pedro", horaLlegada: "08:30", motivo: "Limpieza dental" },
  { mascota: "Simón", tutor: "María", horaLlegada: "08:45", motivo: "Urgencia leve" },
  { mascota: "Luna", tutor: "Jorge", horaLlegada: "09:00", motivo: "Desparasitación" }
];

// Encolar los 5 turnos
turnos.forEach(turno => clinicaCola.encolar(turno));
console.log(`Turnos en espera (Tamaño): ${clinicaCola.obtenerTamanio()}`);
console.log("Siguiente en ser atendido (Frente):", clinicaCola.verFrente().mascota);

console.log("\n--- ATENDIendo turnos (Desencolando) ---");
while (!clinicaCola.estaVacia()) {
  let atendido = clinicaCola.desencolar();
  console.log(`Atendiendo a: ${atendido.mascota} (Motivo: ${atendido.motivo})`);
}

// Probar desencolar en cola vacía
console.log("Desencolar en cola vacía:", clinicaCola.desencolar()); // Debe retornar null


console.log("\n=== COMPARACIÓN DE RENDIMIENTO (100.000 turnos) ===");

const CANTIDAD = 100000;

// Prueba con nuestra Cola basada en Nodos
const colaNodos = new Cola();
console.time("Tiempo Cola con Nodos");
for (let i = 0; i < CANTIDAD; i++) {
  colaNodos.encolar({ id: i });
}
for (let i = 0; i < CANTIDAD; i++) {
  colaNodos.desencolar();
}
console.timeEnd("Tiempo Cola con Nodos");

// Prueba con Array nativo usando push y shift
const arregloNativo = [];
console.time("Tiempo Array con shift()");
for (let i = 0; i < CANTIDAD; i++) {
  arregloNativo.push({ id: i });
}
for (let i = 0; i < CANTIDAD; i++) {
  arregloNativo.shift();
}
console.timeEnd("Tiempo Array con shift()");

console.log("=== FIN DE PRUEBAS ===");
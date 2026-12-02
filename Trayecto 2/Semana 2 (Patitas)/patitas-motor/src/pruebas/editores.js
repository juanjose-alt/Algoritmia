// pruebas/editor.js

const Editor = require('../src/Editor');

console.log("=== PRUEBAS DEL SISTEMA DE DESHACER Y REHACER (EDITOR) ===");

const editor = new Editor();

// Secuencia solicitada:
// 1. Agregar A, 2. Agregar B, 3. Eliminar A, 4. Deshacer, 5. Deshacer, 6. Rehacer, 7. Agregar C, 8. Rehacer

console.log("\n1. Agregar A (Mascota: 'A', Motivo: 'Vacunación')");
editor.agregar("A", { motivo: "Vacunación" });
console.log("Historial:", editor.obtenerHistorial());

console.log("\n2. Agregar B (Mascota: 'B', Motivo: 'Control')");
editor.agregar("B", { motivo: "Control" });
console.log("Historial:", editor.obtenerHistorial());

console.log("\n3. Eliminar A (Mascota: 'A', Motivo: 'Vacunación')");
editor.eliminar("A", "Vacunación");
console.log("Historial:", editor.obtenerHistorial());

console.log("\n4. Deshacer (Debe recuperar a A)");
editor.deshacer();
console.log("Historial:", editor.obtenerHistorial());

console.log("\n5. Deshacer (Debe quitar a B)");
editor.deshacer();
console.log("Historial:", editor.obtenerHistorial());

console.log("\n6. Rehacer (Debe volver a aplicar B)");
editor.rehacer();
console.log("Historial:", editor.obtenerHistorial());

console.log("\n7. Agregar C (Mascota: 'C', Motivo: 'Urgencia' - Esto limpia la pila de rehacer)");
editor.agregar("C", { motivo: "Urgencia" });
console.log("Historial:", editor.obtenerHistorial());

console.log("\n8. Rehacer (No debe hacer nada porque Agregar C limpió la pila de rehacer)");
editor.rehacer();
console.log("Historial final:", editor.obtenerHistorial());

console.log("\n=== FIN DE PRUEBAS DEL EDITOR ===");
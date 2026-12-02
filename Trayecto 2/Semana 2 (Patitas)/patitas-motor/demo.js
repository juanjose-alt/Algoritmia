console.log("==================================================");
console.log("      DEMOSTRACIÓN OFICIAL: PATITAS v1.0      ");
console.log("==================================================");

// 1. Catálogo de servicios y jerarquía
console.log("\n--- SECCIÓN 1: Catálogo de Servicios y Jerarquía ---");
const { catalogo, listarCatalogo, profundidad, contarServicios } = require('./src/dominio/Catalogo');
listarCatalogo(catalogo);
console.log(`Profundidad del catálogo: ${profundidad(catalogo)} niveles`);
console.log(`Total de servicios en el catálogo: ${contarServicios(catalogo)}`);

// 2. Simulación de la mañana con urgencias (Cola FIFO)
console.log("\n--- SECCIÓN 2: Simulación de Turnos de Recepción (Cola) ---");
const Cola = require('./src/estructuras/Cola');
const recepcionCola = new Cola();
recepcionCola.encolar({ mascota: "Lola", tutor: "Carlos", motivo: "Vacunación" });
recepcionCola.encolar({ mascota: "Toby", tutor: "Ana", motivo: "Urgencia menor" });
recepcionCola.encolar({ mascota: "Mía", tutor: "Pedro", motivo: "Control" });

console.log(`Turnos en espera: ${recepcionCola.obtenerTamanio()}`);
console.log("Atendiendo al primero:", recepcionCola.desencolar().mascota);
console.log("Siguiente en la fila:", recepcionCola.verFrente().mascota);

// 3. Corrección con Editor (Deshacer / Rehacer con Pilas)
console.log("\n--- SECCIÓN 3: Sistema de Deshacer y Rehacer (Editor) ---");
const Editor = require('./src/dominio/Editor');
const editorClinico = new Editor();

editorClinico.agregar("Lola", { motivo: "Vacunación" });
console.log("Historial tras agregar Lola:", editorClinico.obtenerHistorial());

editorClinico.agregar("Toby", { motivo: "Radiografía" });
console.log("Historial tras agregar Toby:", editorClinico.obtenerHistorial());

console.log("-> Deshaciendo última acción (Remover Toby)...");
editorClinico.deshacer();
console.log("Historial actual:", editorClinico.obtenerHistorial());

console.log("-> Rehaciendo acción...");
editorClinico.rehacer();
console.log("Historial restaurado:", editorClinico.obtenerHistorial());

// 4. Historiales finales (Lista Enlazada)
console.log("\n--- SECCIÓN 4: Historial Clínico con Lista Enlazada ---");
const ListaEnlazada = require('./src/estructuras/ListaEnlazada');
const historialLola = new ListaEnlazada();
historialLola.agregarAlFinal({ fecha: "02/02", motivo: "Vacunación", costo: 85000 });
historialLola.agregarAlFinal({ fecha: "15/03", motivo: "Control", costo: 40000 });

console.log("Atenciones médicas registradas para Lola:");
historialLola.recorrer(atencion => {
  console.log(` * [${atencion.fecha}] ${atencion.motivo} - Costo: $${atencion.costo.toLocaleString()}`);
});

// 5. Búsqueda de un servicio con ruta y precio de paquete
console.log("\n--- SECCIÓN 5: Búsqueda, Rutas y Paquetes ---");
const { buscarServicio, rutaDeServicio, precioPaquete } = require('./src/dominio/Catalogo');
const servicioBuscado = "Gata";
console.log(`Buscando servicio '${servicioBuscado}':`, buscarServicio(catalogo, servicioBuscado));
console.log(`Ruta jerárquica de '${servicioBuscado}':`, rutaDeServicio(catalogo, servicioBuscado));

const precioPaqCirugias = precioPaquete(catalogo.subcategorias[1]);
console.log(`Precio del paquete 'Cirugías' (con 10% de descuento): $${precioPaqCirugias.toLocaleString()}`);

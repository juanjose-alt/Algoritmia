const Nodo = require('../estructuras/Nodo');
const ListaEnlazada = require('../estructuras/ListaEnlazada');
const Cola = require('../estructuras/Cola');
const Pila = require('../estructuras/Pila');
const { contarServicios, buscarServicio } = require('../dominio/Catalogo');
const Editor = require('../dominio/Editor');

let fallas = 0;

function verificar(nombrePrueba, condicion) {
  if (condicion) {
    console.log(`[OK] ${nombrePrueba}`);
  } else {
    console.error(`[FALLA] ❌ ${nombrePrueba}`);
    fallas++;
  }
}

console.log("=== EJECUTANDO PRUEBAS AUTOMATIZADAS DE PATITAS v1.0 ===");

// 1. Pruebas de Nodo
const nodoTest = new Nodo("Dato 1");
verificar("Nodo: almacena dato correctamente", nodoTest.dato === "Dato 1");
verificar("Nodo: siguiente inicia en null", nodoTest.siguiente === null);

// 2. Pruebas de ListaEnlazada
const listaTest = new ListaEnlazada();
verificar("ListaEnlazada: inicia vacía", listaTest.estaVacia() && listaTest.obtenerTamanio() === 0);
listaTest.agregarAlFinal("A");
listaTest.agregarAlInicio("B");
verificar("ListaEnlazada: inserciones correctas y tamaño 2", listaTest.obtenerTamanio() === 2);

// 3. Pruebas de Cola (FIFO)
const colaTest = new Cola();
verificar("Cola: desencolar vacía retorna null de forma segura", colaTest.desencolar() === null);
colaTest.encolar("Turno 1");
colaTest.encolar("Turno 2");
verificar("Cola: orden FIFO correcto (sale Turno 1)", colaTest.desencolar() === "Turno 1");

// 4. Pruebas de Pila (LIFO)
const pilaTest = new Pila();
verificar("Pila: desapilar vacía retorna null", pilaTest.desapilar() === null);
pilaTest.apilar("Acción 1");
pilaTest.apilar("Acción 2");
verificar("Pila: orden LIFO correcto (sale Acción 2)", pilaTest.desapilar() === "Acción 2");

// 5. Pruebas de Dominio / Catálogo
const { catalogo } = require('../dominio/Catalogo');
verificar("Catálogo: cuenta correctamente los servicios (9 originales)", contarServicios(catalogo) === 9);
verificar("Catálogo: encuentra un servicio existente", buscarServicio(catalogo, "Rabia") !== null);
verificar("Catálogo: retorna null al buscar un servicio inexistente", buscarServicio(catalogo, "Inexistente") === null);

// 6. Pruebas de Editor (Undo/Redo)
const editorTest = new Editor();
editorTest.agregar("MascotaX", { motivo: "Consulta" });
verificar("Editor: agrega registro correctamente", editorTest.obtenerHistorial().length === 1);
editorTest.deshacer();
verificar("Editor: deshacer revierte la adición", editorTest.obtenerHistorial().length === 0);

if (fallas === 0) {
  console.log("✨ TODAS LAS PRUEBAS PASARON EXITOSAMENTE (OK) ✨");
} else {
  console.error(`⚠️ Se detectaron ${fallas} fallas en las pruebas.`);
}

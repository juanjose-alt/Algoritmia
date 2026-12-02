const Pila = require('../estructuras/Pila');

class Editor {
  constructor() {
    // Simulamos el historial clínico con un arreglo de atenciones/registros
    this.historial = [];
    this.deshacerPila = new Pila();
    this.rehacerPila = new Pila();
  }

  // Agregar una atención clínica
  agregar(mascota, atencion) {
    // 1. Ejecutar la acción
    const registro = { mascota, atencion };
    this.historial.push(registro);

    // 2. Registrar en la pila de deshacer cómo revertir esto (eliminándolo)
    this.deshacerPila.apilar({
      tipo: 'AGREGAR',
      descripcion: `Agregar atención a ${mascota}`,
      revertir: () => {
        // Para deshacer un "agregar", removemos el último registro de esa mascota
        const index = this.historial.findIndex(h => h.mascota === mascota && h.atencion.motivo === atencion.motivo);
        if (index !== -1) {
          this.historial.splice(index, 1);
        }
      },
      reaplicar: () => {
        this.historial.push(registro);
      }
    });

    // 3. Regla: Acción nueva vacía la pila de rehacer
    this.rehacerPila = new Pila();
  }

  // Eliminar una atención según condición
  eliminar(mascota, motivo) {
    const index = this.historial.findIndex(h => h.mascota === mascota && h.atencion.motivo === motivo);
    if (index === -1) return; // Si no existe, no hace nada

    const registroEliminado = this.historial[index];
    // Ejecutar eliminación
    this.historial.splice(index, 1);

    // Registrar en deshacer
    this.deshacerPila.apilar({
      tipo: 'ELIMINAR',
      descripcion: `Eliminar atención de ${mascota}`,
      revertir: () => {
        // Para deshacer un "eliminar", volvemos a insertar el registro
        this.historial.push(registroEliminado);
      },
      reaplicar: () => {
        const idx = this.historial.findIndex(h => h.mascota === mascota && h.atencion.motivo === motivo);
        if (idx !== -1) this.historial.splice(idx, 1);
      }
    });

    this.rehacerPila = new Pila();
  }

  // Deshacer última acción
  deshacer() {
    if (this.deshacerPila.estaVacia()) {
      console.log("-> No hay acciones para deshacer.");
      return;
    }

    const accion = this.deshacerPila.desapilar();
    accion.revertir();
    this.rehacerPila.apilar(accion);
    console.log(`[Deshacer] Se revirtió: ${accion.descripcion}`);
  }

  // Rehacer acción deshecha
  rehacer() {
    if (this.rehacerPila.estaVacia()) {
      console.log("-> No hay acciones para rehacer.");
      return;
    }

    const accion = this.rehacerPila.desapilar();
    accion.reaplicar();
    this.deshacerPila.apilar(accion);
    console.log(`[Rehacer] Se reápico: ${accion.descripcion}`);
  }

  // Ver estado actual del historial
  obtenerHistorial() {
    return this.historial;
  }
}

module.exports = Editor;
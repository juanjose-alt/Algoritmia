// src/ListaEnlazada.js

const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  // Verifica si la lista está vacía
  estaVacia() {
    return this.tamanio === 0;
  }

  // Retorna el tamaño actual de la lista
  obtenerTamanio() {
    return this.tamanio;
  }

  // Inserción al inicio en O(1)
  agregarAlInicio(dato) {
    const nuevoNodo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      nuevoNodo.siguiente = this.cabeza;
      this.cabeza = nuevoNodo;
    }
    this.tamanio++;
  }

  // Inserción al final en O(1) usando la referencia cola
  agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }
    this.tamanio++;
  }

  // Recorre la lista ejecutando un callback por cada dato
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // Convierte los datos de la lista en un arreglo plano (ideal para pruebas)
  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => {
      resultado.push(dato);
    });
    return resultado;
  }


  // --- MÉTODOS RECURSIVOS ---

  // 1. Tamaño recursivo
  tamanioRecursivo() {
    return this._tamanioAux(this.cabeza);
  }

  _tamanioAux(nodo) {
    // Caso base: si el nodo es null, el tamaño acumulado en esta rama es 0
    if (nodo === null) {
      return 0;
    }
    // Reducción y combinación: 1 por el nodo actual + el resultado del resto
    return 1 + this._tamanioAux(nodo.siguiente);
  }

  // 2. Costo total recursivo (asumiendo que dato tiene la propiedad costo)
  costoTotalRecursivo() {
    return this._costoTotalAux(this.cabeza);
  }

  _costoTotalAux(nodo) {
    if (nodo === null) {
      return 0;
    }
    const costoActual = nodo.dato.costo || 0;
    return costoActual + this._costoTotalAux(nodo.siguiente);
  }

  // 3. Búsqueda recursiva según una condición (callback)
  buscarRecursivo(condicion) {
    return this._buscarAux(this.cabeza, condicion);
  }

  _buscarAux(nodo, condicion) {
    if (nodo === null) {
      return null; // Caso base: no encontrado
    }
    if (condicion(nodo.dato)) {
      return nodo.dato; // Encontrado
    }
    return this._buscarAux(nodo.siguiente, condicion); // Continuar búsqueda
  }

  // 4. Imprimir al revés sin arreglos ni pilas explícitas (usando la pila de llamadas)
  imprimirAlReves() {
    this._imprimirAlRevesAux(this.cabeza);
  }

  _imprimirAlRevesAux(nodo) {
    if (nodo === null) {
      return; // Caso base
    }
    // 1. Primero avanzamos hasta el final de la lista de forma recursiva
    this._imprimirAlRevesAux(nodo.siguiente);
    // 2. Imprimimos en el viaje de regreso (orden inverso)
    console.log("Atención:", nodo.dato);
  }
}


module.exports = ListaEnlazada;
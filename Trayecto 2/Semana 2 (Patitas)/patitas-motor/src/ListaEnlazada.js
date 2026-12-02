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
}

module.exports = ListaEnlazada;
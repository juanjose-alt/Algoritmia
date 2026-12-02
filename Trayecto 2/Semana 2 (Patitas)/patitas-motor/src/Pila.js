
const Nodo = require('./Nodo');

class Pila {
  constructor() {
    this.tope = null;
    this.tamanio = 0;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  // Apilar un elemento en el tope O(1)
  apilar(dato) {
    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = this.tope;
    this.tope = nuevoNodo;
    this.tamanio++;
  }

  // Desapilar el elemento del tope O(1)
  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const datoRemovido = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.tamanio--;
    return datoRemovido;
  }

  // Ver el elemento en el tope sin removerlo
  verTope() {
    if (this.estaVacia()) {
      return null;
    }
    return this.tope.dato;
  }
}

module.exports = Pila;
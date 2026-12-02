
const Nodo = require('./Nodo');

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.tamanio = 0;
  }

  // Retorna true si la cola está vacía
  estaVacia() {
    return this.tamanio === 0;
  }

  // Retorna la cantidad de elementos en la cola
  obtenerTamanio() {
    return this.tamanio;
  }

  // Agrega un elemento al final de la cola (O(1))
  encolar(dato) {
    const nuevoNodo = new Nodo(dato);
    if (this.estaVacia()) {
      this.frente = nuevoNodo;
      this.final = nuevoNodo;
    } else {
      this.final.siguiente = nuevoNodo;
      this.final = nuevoNodo;
    }
    this.tamanio++;
  }

  // Remueve y retorna el elemento del frente de la cola (O(1))
  desencolar() {
    if (this.estaVacia()) {
      return null;
    }

    const datoRemovido = this.frente.dato;
    this.frente = this.frente.siguiente;
    this.tamanio--;

    // Si la cola queda vacía, aseguramos que final también sea null
    if (this.estaVacia()) {
      this.final = null;
    }

    return datoRemovido;
  }

  // Permite ver el elemento al frente sin removerlo
  verFrente() {
    if (this.estaVacia()) {
      return null;
    }
    return this.frente.dato;
  }
}

module.exports = Cola;
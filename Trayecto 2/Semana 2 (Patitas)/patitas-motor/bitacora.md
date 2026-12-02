RETO 1: 

1. Diagrama del historial médico (nodos y enlaces)

[Atención 1: Vacunación] ---> [Atención 2: Control de peso] ---> [Atención 3: Limpieza dental] ---> null

La cabeza de la lista apunta al primer nodo (nodo1), desde ahí podemos recorrer los demás nodos siguiendo sus enlaces.

2. Experimento: ¿Qué pasa si perdemos un enlace?

Para probar qué sucede, cambiamos la referencia de nodo1.siguiente a null. Con esto rompemos la conexión entre el primer y el segundo nodo.

¿Qué pasa cuando recorremos la lista?

El ciclo while empieza desde cabeza, que apunta al primer nodo. Por eso, inicialmente solo muestra la primera atención. Cuando intenta avanzar al siguiente nodo, encuentra un null y el recorrido termina.

¿Por qué sucede esto?

Esto pasa porque las listas enlazadas funcionan mediante referencias que conectan un nodo con el siguiente. Si eliminamos uno de esos enlaces, los nodos que vienen después quedan desconectados de la lista principal.

Aunque esos nodos siguen existiendo en memoria, ya no podemos acceder a ellos recorriendo la lista desde cabeza.


RETO 2: 

Lista enlazada con cabeza, cola y análisis de complejidad

Diagramas de referencias según el estado de la lista

A. Lista vacía (tamaño = 0)

Cuando la lista está vacía, tanto cabeza como cola tienen el valor null porque todavía no hay ningún nodo.

Si agregamos un nuevo nodo, ya sea al inicio o al final, este pasa a ser tanto la cabeza como la cola de la lista.

B. Lista con un solo nodo (tamaño = 1)

En este caso, cabeza y cola apuntan al mismo nodo.

- Agregar al inicio: el nuevo nodo apunta al que ya estaba en la lista y después se actualiza cabeza para que apunte al nuevo nodo. La cola sigue siendo la misma.

- Agregar al final: el nodo que está en cola apunta al nuevo nodo y luego actualizamos cola para que apunte al nuevo. Cabeza no cambia.

C. Lista con varios nodos (tamaño >= 2)

Cuando ya tenemos varios nodos, las operaciones funcionan de la siguiente manera:

- Agregar al inicio: el nuevo nodo apunta a la cabeza actual y después cabeza se actualiza para que apunte al nuevo nodo. La cola no cambia.

- Agregar al final: el último nodo apunta al nuevo nodo y después actualizamos cola. La cabeza se mantiene igual.

Análisis de complejidad temporal (Big O)

- agregarAlInicio(dato) = O(1)

Esta operación tiene un tiempo constante porque solamente necesitamos cambiar algunas referencias. No importa si la lista tiene 1 o 1000 nodos, el proceso es prácticamente el mismo.

- agregarAlFinal(dato) = O(1)

También tiene tiempo constante porque guardamos una referencia a la cola. Esto nos permite agregar un nodo al final sin tener que recorrer toda la lista.

- recorrer(callback) = O(n)
- aArreglo() = O(n)

Estas dos operaciones tienen complejidad lineal porque necesitan pasar por cada uno de los nodos de la lista para leer sus datos o procesarlos. Por eso, mientras más nodos tenga la lista, más tiempo tardará el recorrido.
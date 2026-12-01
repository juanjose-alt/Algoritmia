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
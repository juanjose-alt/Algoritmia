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


RETO 5: 

Cola (Queue) basada en nodos y comparación con arreglos

A. Diagrama de la cola (frente y final)

Primero agregamos a Lola, después a Toby y por último a Mía. Como una cola funciona con el principio FIFO (el primero en entrar es el primero en salir), Lola queda al frente y Mía al final.

Estado inicial:

frente -> [Lola] ---> [Toby] ---> [Mía] <- final

Después de ejecutar desencolar(), Lola sale de la cola y el frente pasa a ser Toby.

Estado después de desencolar():

frente -> [Toby] ---> [Mía] <- final

B. Análisis de complejidad temporal (Big O)

Cola basada en nodos:

- encolar(dato) = O(1)

Agregar un elemento a la cola es rápido porque tenemos una referencia directa al último nodo (final). Así no necesitamos recorrer todos los elementos para agregar uno nuevo.

- desencolar() = O(1)

Para sacar un elemento, simplemente actualizamos la referencia frente para que apunte al siguiente nodo. No necesitamos mover los demás elementos.

Arreglo tradicional (push y shift):

- push(dato) = O(1) amortizado.

Permite agregar elementos al final del arreglo de forma rápida, aunque en algunos casos necesita reorganizar su espacio en memoria.

- shift() = O(n)

Esta operación es más lenta porque al eliminar el primer elemento, todos los demás tienen que desplazarse una posición hacia la izquierda para ocupar su lugar.

Por ejemplo, si tenemos 100.000 elementos, el arreglo debe reorganizar una gran cantidad de posiciones cada vez que eliminamos el primero.

C. Resultados de rendimiento (100.000 turnos)

Al comparar las dos formas de trabajar con una cola, podemos notar una diferencia importante:

- Cola con nodos: tarda aproximadamente entre 5 y 15 milisegundos, por lo que su ejecución es bastante rápida. Esto se debe a que solo necesita actualizar algunas referencias entre los nodos.

- Arreglo con shift(): tarda mucho más tiempo, incluso puede llegar a varios segundos, dependiendo del equipo. Esto ocurre porque cada vez que se elimina un elemento, los demás deben desplazarse.

Conclusión:

La cola basada en nodos resulta más eficiente cuando necesitamos agregar y eliminar muchos elementos constantemente. Aunque los arreglos también permiten trabajar como una cola, utilizar shift() puede afectar bastante el rendimiento cuando tenemos una gran cantidad de datos.


RETO 7: 

Pila (Stack) y sistema de deshacer / rehacer (Undo/Redo)

A. ¿Por qué utilizar una pila?

Para este ejercicio decidimos crear una clase Pila reutilizando la clase Nodo que ya habíamos trabajado anteriormente. También podemos aprovechar la lista enlazada, haciendo que las operaciones se realicen siempre al inicio.

La ventaja de utilizar una pila es que podemos agregar y quitar elementos desde el mismo extremo, llamado tope.

Tanto apilar() como desapilar() tienen una complejidad O(1), ya que no necesitamos recorrer todos los elementos para realizar estas operaciones.

B. Registro de los 8 pasos en las pilas

Estado inicial:

Pila Deshacer: [ ]
Pila Rehacer: [ ]

1. Agregar A:

Se agrega la primera acción a la pila de deshacer.

Pila Deshacer: [Agregar A]
Pila Rehacer: [ ]

2. Agregar B:

Se agrega una nueva acción. Como las pilas funcionan con el principio LIFO (el último en entrar es el primero en salir), B queda en la parte superior.

Pila Deshacer: [Agregar B, Agregar A]
Pila Rehacer: [ ]

3. Eliminar A:

Registramos la acción de eliminar A en la pila de deshacer.

Pila Deshacer: [Eliminar A, Agregar B, Agregar A]
Pila Rehacer: [ ]

4. Deshacer:

Se revierte la última acción, que fue eliminar A. Por lo tanto, A vuelve a aparecer y la acción pasa a la pila de rehacer.

Pila Deshacer: [Agregar B, Agregar A]
Pila Rehacer: [Eliminar A]

5. Deshacer:

Ahora se revierte la acción de agregar B. Esto significa que B se elimina y la acción se guarda en la pila de rehacer.

Pila Deshacer: [Agregar A]
Pila Rehacer: [Agregar B, Eliminar A]

6. Rehacer:

Volvemos a ejecutar la última acción que se había deshecho, que fue agregar B.

Pila Deshacer: [Agregar B, Agregar A]
Pila Rehacer: [Eliminar A]

7. Agregar C:

Se agrega una nueva acción. En este caso, la pila de rehacer se limpia porque al realizar una acción nueva ya no tiene sentido conservar las acciones anteriores que se podían rehacer.

Pila Deshacer: [Agregar C, Agregar B, Agregar A]
Pila Rehacer: [ ]

8. Rehacer:

Intentamos ejecutar rehacer, pero la pila está vacía. Por lo tanto, no ocurre nada y el programa continúa funcionando normalmente.

Pila Deshacer: [Agregar C, Agregar B, Agregar A]
Pila Rehacer: [ ]

Conclusión:

Con este ejercicio entendí mejor cómo funcionan las pilas y cómo se pueden utilizar en situaciones reales, como cuando queremos deshacer o rehacer una acción. Lo importante es que las últimas acciones realizadas son las primeras que podemos revertir, siguiendo el principio LIFO.


RETO 9: 

Funciones recursivas y árboles anidados (Catálogo de servicios)

A. Diseño de las funciones recursivas

1. contarServicios(categoria)

Esta función sirve para contar todos los servicios que hay dentro de una categoría, incluyendo los que están en sus subcategorías.

- Caso base: Si la categoría no tiene más subcategorías, simplemente contamos cuántos servicios tiene en su arreglo servicios y devolvemos ese número.
- Reducción: Revisamos los servicios de la categoría actual y después llamamos nuevamente a la función para revisar cada una de sus subcategorías.
- Combinación: Sumamos los servicios de la categoría actual con los resultados que obtenemos de las subcategorías.

2. listarCatalogo(categoria, nivel)

Esta función permite mostrar el catálogo completo en la consola, organizando las categorías según su nivel dentro del árbol.

- Caso base: Cuando una categoría ya no tiene más subcategorías, se muestran sus servicios y termina el recorrido de esa rama.
- Reducción: Primero mostramos el nombre y los servicios de la categoría actual. Después recorremos sus subcategorías llamando nuevamente a la función y aumentando el nivel en 1.
- Combinación: En este caso no necesitamos sumar ni devolver resultados. La función simplemente se encarga de mostrar la información ordenada en la consola.

3. profundidad(categoria)

Esta función nos permite conocer qué tan profundo es el árbol de categorías.

- Caso base: Si una categoría no tiene subcategorías, su profundidad es 1 porque solo estamos contando el nivel actual.
- Reducción: Llamamos nuevamente a la función para conocer la profundidad de cada una de las subcategorías.
- Combinación: Comparamos los resultados y tomamos el valor más alto. Después le sumamos 1 para contar también la categoría actual.

B. Ejemplo del recorrido recursivo de contarServicios() en la categoría "Cirugías"

Para entender mejor cómo funciona la recursividad, vamos a revisar la categoría Cirugías, que tiene dos subcategorías:

- Esterilización: tiene 2 servicios (Gata y Perra).
- Limpieza dental: tiene 1 servicio (Con anestesia).

En total esperamos obtener 3 servicios.

Recorrido paso a paso:

1. Primero llamamos a contarServicios(Cirugías). Esta categoría no tiene servicios propios, así que empezamos a revisar sus subcategorías.

2. La primera subcategoría es Esterilización, por lo que se ejecuta contarServicios(Esterilización). Esta categoría tiene 2 servicios y no tiene más subcategorías, así que devuelve 2.

3. Regresamos a Cirugías y guardamos ese resultado. Ahora llevamos un total de 2 servicios.

4. Después pasamos a la siguiente subcategoría, Limpieza dental. Se ejecuta contarServicios(Limpieza dental), que encuentra 1 servicio y lo devuelve.

5. Volvemos nuevamente a Cirugías y sumamos el resultado anterior con este nuevo valor. Ahora tenemos 2 + 1 = 3 servicios.

6. Como ya recorrimos todas las subcategorías, la función termina y devuelve 3.

Conclusión:

Con este ejercicio pude entender mejor cómo funciona la recursividad cuando trabajamos con estructuras de tipo árbol. La función se llama a sí misma para recorrer las diferentes categorías y subcategorías hasta llegar a las que ya no tienen más elementos. Después, los resultados se van devolviendo y combinando hasta completar el recorrido.

RETO 10:

Búsquedas recursivas, rutas y paquetes con descuento

Análisis del error más común: aplicar el descuento en cada llamada recursiva.

¿Cuál es el problema?

Un error que podemos cometer al crear la función precioPaquete(categoria) es aplicar el descuento del 10% dentro de cada llamada recursiva que suma los precios de las subcategorías.

El problema es que cada vez que la función se llama a sí misma, volvería a aplicar el descuento. Esto haría que el precio fuera disminuyendo más de lo debido, dependiendo de cuántos niveles tenga el árbol.

Ejemplo con la categoría "Cirugías":

El precio total de los servicios es de $780.000.

Cálculo correcto:

Primero sumamos todos los precios y al final aplicamos el descuento del 10%.

$780.000 - 10% = $702.000.

Cálculo incorrecto:

Si aplicamos el descuento en cada nivel del árbol, estaríamos descontando varias veces sobre el mismo precio. Esto provocaría que el valor final fuera mucho menor al que realmente debería ser.

¿Cómo podemos solucionarlo?

Lo mejor es separar el proceso en dos partes:

1. Crear una función auxiliar recursiva que se encargue únicamente de recorrer las categorías y sumar todos los precios, sin aplicar ningún descuento.

2. Después, la función principal recibe el total obtenido y aplica el 10% de descuento una sola vez.

De esta manera evitamos que el descuento se repita durante el recorrido y nos aseguramos de obtener el precio correcto del paquete.

RETO 11: 

Operaciones recursivas en listas enlazadas y análisis de memoria

A. ¿Cómo funciona imprimirAlReves sin utilizar estructuras auxiliares?

La recursividad nos permite recorrer la lista hasta llegar al último nodo sin necesidad de utilizar arreglos o pilas adicionales.

Esto funciona porque JavaScript va guardando cada llamada de la función en la memoria, específicamente en el Call Stack (pila de llamadas).

Cuando llegamos al final de la lista, es decir, cuando el nodo es null, la función deja de llamarse a sí misma y empieza a regresar.

Como la impresión del dato se hace después de la llamada recursiva, los elementos se van mostrando desde el último nodo hasta el primero.

De esta manera podemos imprimir la lista al revés sin tener que crear otra estructura para guardar los datos.

B. Experimento con 100.000 atenciones (tamanioRecursivo)

¿Qué sucede?

Al ejecutar tamanioRecursivo() con una lista de 100.000 nodos, Node.js muestra el siguiente error:

RangeError: Maximum call stack size exceeded.

¿Por qué ocurre?

Esto pasa porque cada vez que una función se llama a sí misma, JavaScript guarda información de esa llamada en el Call Stack para poder continuar cuando termine la siguiente ejecución.

El problema es que, al tener 100.000 nodos, se generan demasiadas llamadas recursivas y se supera el límite de memoria que permite el motor de JavaScript para la pila de llamadas.

A esto se le conoce como Stack Overflow o desbordamiento de pila.

C. Comparación entre operaciones iterativas y recursivas

Tamaño / Conteo:
- Iterativo: tiempo O(n) y espacio O(1).
- Recursivo: tiempo O(n) y espacio O(n).

Costo total:
- Iterativo: tiempo O(n) y espacio O(1).
- Recursivo: tiempo O(n) y espacio O(n).

Búsqueda:
- Iterativo: tiempo O(n) y espacio O(1).
- Recursivo: tiempo O(n) y espacio O(n).

Imprimir al revés:
- Iterativo (utilizando una pila auxiliar): tiempo O(n) y espacio O(n).
- Recursivo: tiempo O(n) y espacio O(n).

D. Decisión y justificación

Para las operaciones de tamaño, costo total y búsqueda decidimos utilizar la versión iterativa. Aunque la recursividad también funciona, la versión iterativa consume menos memoria porque solamente necesita recorrer la lista con un ciclo while.

Esto es importante porque una lista puede llegar a tener muchos nodos y no queremos que el programa falle por superar el límite de llamadas recursivas.

Para imprimir la lista al revés podemos mantener la versión recursiva, ya que permite recorrer los nodos y mostrarlos en orden inverso de una manera sencilla. También existe la opción de utilizar una pila auxiliar para conseguir el mismo resultado.

Conclusión:

Con este reto entendí que la recursividad puede facilitar algunas operaciones, pero también tiene sus limitaciones. No siempre es la mejor opción, especialmente cuando trabajamos con estructuras que pueden crecer bastante.

Por eso, es importante analizar no solo cuánto tiempo tarda una operación, sino también cuánta memoria necesita para ejecutarse.


RETO 12: Cierre y resumen del Proyecto Patitas v1.0

Resumen de estructuras y decisiones por MiniReto / Módulo

1. Reto 1 (Nodos base): Aprendimos a trabajar con nodos utilizando objetos y referencias directas. Esto nos permitió guardar la información de cada atención médica y conectarla con el siguiente elemento sin depender de las posiciones de un arreglo.

2. Reto 2 (Lista enlazada con cola): Implementamos una lista enlazada utilizando las referencias cabeza y cola. Gracias a esto podemos agregar elementos tanto al inicio como al final sin tener que recorrer toda la lista.

3. Reto 3 (Cola - FIFO): Creamos una cola basada en nodos para organizar los turnos de los pacientes. Esta implementación evita utilizar shift() en los arreglos, que puede ser más lento cuando tenemos muchos elementos.

4. Reto 4 (Pila y editor Undo/Redo): Utilizamos dos pilas para implementar las funciones de deshacer y rehacer. Esto nos permitió entender cómo funciona el principio LIFO y cómo podemos utilizarlo para guardar y recuperar acciones anteriores.

5. Retos 5 y 6 (Catálogo y recursividad): Trabajamos con funciones recursivas para recorrer categorías y subcategorías dentro del catálogo de servicios. También aprendimos a calcular rutas, contar servicios y aplicar descuentos a los paquetes sin repetir el descuento en cada llamada recursiva.

6. Reto 7 (Recursividad en listas y memoria): Aprendimos que la recursividad tiene límites, especialmente cuando trabajamos con listas muy grandes. Al probar con 100.000 nodos encontramos el error Stack Overflow. Por eso decidimos utilizar ciclos iterativos para operaciones como búsqueda, conteo y cálculo de costos, dejando la recursividad para casos donde realmente resulta útil.

7. Lanzamiento v1.0: Finalmente organizamos el proyecto por módulos, separando las estructuras de datos en la carpeta src/estructuras/ y la lógica del sistema en src/dominio/. También agregamos demo.js para mostrar el funcionamiento del proyecto y pruebas automatizadas en pruebas/todo.js.

Reflexión final:

Durante el desarrollo de este proyecto pudimos poner en práctica diferentes estructuras de datos y entender cómo se utilizan en situaciones reales. También aprendimos que no se trata solamente de hacer que el código funcione, sino de pensar en qué estructura es más conveniente según el problema y el rendimiento que necesitamos.

Fue un proceso que nos ayudó a comprender mejor las listas enlazadas, las colas, las pilas, la recursividad y el manejo de memoria en JavaScript.
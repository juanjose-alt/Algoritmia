# Patitas - Motor de Historial Clínico
Proyecto académico para modelar historiales médicos veterinarios mediante listas enlazadas en JavaScript.

Patitas - Motor de historial clínico y gestión veterinaria (v1.0)

Este proyecto consiste en desarrollar un sistema para la gestión de una clínica veterinaria llamada Patitas. La idea es utilizar diferentes estructuras de datos creadas desde cero en JavaScript para organizar los historiales médicos, administrar los turnos y gestionar la información de los pacientes.

Estructuras implementadas y su uso en Patitas

1. Nodo (src/estructuras/Nodo.js)

Es la base de las demás estructuras. Cada nodo guarda la información de una atención médica y una referencia al siguiente nodo.

2. Lista enlazada (src/estructuras/ListaEnlazada.js)

Se utiliza para guardar los historiales médicos de cada paciente. Permite agregar nuevas atenciones tanto al inicio como al final de la lista.

3. Cola (src/estructuras/Cola.js)

Se encarga de organizar los turnos de espera de los pacientes. Funciona siguiendo el principio FIFO (el primero en entrar es el primero en salir).

4. Pila (src/estructuras/Pila.js)

Se utiliza para guardar las acciones que se pueden deshacer o rehacer dentro del editor clínico. Funciona con el principio LIFO (el último en entrar es el primero en salir).

5. Catálogo y editor (src/dominio/)

Esta parte permite organizar los servicios veterinarios en categorías y subcategorías. Para recorrer esta estructura se utilizan funciones recursivas, que también permiten calcular rutas de servicios y aplicar descuentos en paquetes.

Cómo ejecutar la demostración y las pruebas

1. Ejecutar la demostración completa

Para probar el funcionamiento del proyecto y ver las diferentes estructuras de datos en acción, podemos ejecutar el siguiente comando desde la terminal:

node demo.js
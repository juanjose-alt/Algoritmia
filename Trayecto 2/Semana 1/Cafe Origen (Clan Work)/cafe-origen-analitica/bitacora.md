# Bitácora de uso de IA

La calificación de esta bitácora corresponde al uso de IA. Cuenta qué consultaste, cómo verificaste la respuesta y qué decidiste hacer con ella.

Cuando uses IA para trabajar en el proyecto, copia esta ficha al final del archivo. Una o dos frases por respuesta bastan. Guarda la pregunta tal como la escribiste. Si incluía una contraseña o datos personales, omite esa parte.

## Ficha para copiar

**Fecha y MiniReto:**  
**¿Para qué usé la IA?**  
**¿Qué problema quería resolver?**  
**¿Qué le pregunté exactamente?**  
**¿Cómo comprobé la respuesta?**  
**¿Qué usé, cambié o descarté?**  

## Dos ejemplos ficticios

### Entender un acumulador

- **Uso:** entender una línea de `totalPorCiudad`.
- **Problema:** no entendía qué valor tenía el acumulador la segunda vez que aparecía Medellín.
- **Pregunta:** «Si la primera venta de Medellín vale 84.000 y la siguiente 42.000, ¿cuánto vale `totales[ciudad]` antes y después de cada suma?».
- **Comprobación:** seguí las dos ventas en papel. La primera dejó 84.000 y la segunda llevó el total a 126.000.
- **Decisión:** usé la explicación para leer el ciclo. El código ya daba el resultado esperado.

### Revisar una sugerencia

- **Uso:** revisar el cálculo del ticket promedio.
- **Problema:** al dividir por la cantidad de filas del 4 de septiembre me daba 60.000 COP.
- **Pregunta:** «Ese día hay dos filas y una tiene cantidad cero. ¿Qué debería contar en el denominador?».
- **Comprobación:** revisé las filas 7 y 8. Solo la 7 registra una compra con unidades. Ejecuté `node src/verificar.js` y comparé el resultado con 120.000 / 1.
- **Decisión:** descarté dividir por `ventas.length` para este indicador.

## Mi registro



const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 }
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 }
          ],
          subcategorias: []
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 }
      ],
      subcategorias: []
    }
  ]
};

// 1. Contar todos los servicios recursivamente
function contarServicios(categoria) {
  let total = categoria.servicios.length;

  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }

  return total;
}

// 2. Listar el catálogo completo con sangría basada en el nivel
function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}- **${categoria.nombre}**`);

  // Imprimir servicios de esta categoría
  for (const servicio of categoria.servicios) {
    console.log(`${sangria}    * ${servicio.servicio || servicio.nombre}: $${servicio.precio.toLocaleString()}`);
  }

  // Llamada recursiva para las subcategorías
  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

// 3. Calcular la profundidad máxima del catálogo recursivamente
function profundidad(categoria) {
  // Caso base: si no hay subcategorías, la profundidad de esta rama es 1
  if (!categoria.subcategorias || categoria.subcategorias.length === 0) {
    return 1;
  }

  let maxProfundidadHija = 0;
  for (const sub of categoria.subcategorias) {
    const profSub = profundidad(sub);
    if (profSub > maxProfundidadHija) {
      maxProfundidadHija = profSub;
    }
  }

  return 1 + maxProfundidadHija;
}

// --- PRUEBAS Y VERIFICACIÓN ---

console.log("=== PRUEBAS DEL CATÁLOGO (ORIGINAL) ===");
console.log(`Total de servicios: ${contarServicios(catalogo)}`); // Debe dar 9
console.log(`Profundidad del catálogo: ${profundidad(catalogo)}`); // Debe dar 3

console.log("\n--- Listado del Catálogo ---");
listarCatalogo(catalogo);

// 4. Agregar una subcategoría nueva dentro de "Especializada" ("Oftalmología")
const especializada = catalogo.subcategorias[0].subcategorias[0];
especializada.subcategorias.push({
  nombre: "Oftalmología",
  servicios: [
    { nombre: "Examen de retina", precio: 95000 }
  ],
  subcategorias: []
});

console.log("\n=== PRUEBAS TRAS AGREGAR 'Oftalmología' (Nivel 4) ===");
console.log(`Nuevo total de servicios: ${contarServicios(catalogo)}`); // Debe dar 10
console.log(`Nueva profundidad del catálogo: ${profundidad(catalogo)}`); // Debe dar 4

// 1. buscarServicio(categoria, nombre): Devuelve el objeto servicio o null (con parada temprana)
function buscarServicio(categoria, nombre) {
  // Buscar en los servicios propios de la categoría actual
  for (const servicio of categoria.servicios) {
    if (servicio.nombre.toLowerCase() === nombre.toLowerCase()) {
      return servicio;
    }
  }

  // Buscar recursivamente en las subcategorías
  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado; // Retorno temprano al hallar el resultado
    }
  }

  return null;
}

// 2. rutaDeServicio(categoria, nombre): Devuelve un arreglo con la ruta o null
function rutaDeServicio(categoria, nombre) {
  // Verificar si el servicio está en esta categoría
  for (const servicio of categoria.servicios) {
    if (servicio.nombre.toLowerCase() === nombre.toLowerCase()) {
      return [categoria.nombre, servicio.nombre];
    }
  }

  // Buscar en las subcategorías
  for (const sub of categoria.subcategorias) {
    const rutaHija = rutaDeServicio(sub, nombre);
    if (rutaHija !== null) {
      // Si se encontró en una subcategoría, anteponemos el nombre actual
      return [categoria.nombre, ...rutaHija];
    }
  }

  return null;
}

// Función auxiliar para sumar precios recursivamente sin aplicar descuentos intermedios
function sumarPrecios(categoria) {
  let suma = 0;
  for (const servicio of categoria.servicios) {
    suma += servicio.precio;
  }
  for (const sub of categoria.subcategorias) {
    suma += sumarPrecios(sub);
  }
  return suma;
}

// 3. precioPaquete(categoria): Suma todo y aplica el 10% de descuento solo una vez al final
function precioPaquete(categoria) {
  const totalBruto = sumarPrecios(categoria);
  const descuento = totalBruto * 0.10;
  return totalBruto - descuento;
}

// 4. serviciosEnRango(categoria, min, max): Devuelve todos los servicios dentro del rango de precios
function serviciosEnRango(categoria, min, max) {
  let resultados = [];

  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultados.push({ ...servicio, categoria: categoria.nombre });
    }
  }

  for (const sub of categoria.subcategorias) {
    resultados = resultados.concat(serviciosEnRango(sub, min, max));
  }

  return resultados;
}

// Exportar todas las funciones y el catálogo
module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
};
const ingredientes = [
  { nombre: "Aceite", peso: 866, precio: 37.50 },
{ nombre: "Aceite de oliva", peso: 1000, precio: 150.00 },
{ nombre: "Aceituna negra", peso: 1000, precio: 190.00 },
{ nombre: "Agua", peso: 1000, precio: 3.00 },
{ nombre: "Agua mineral", peso: 1750, precio: 30.00 },
{ nombre: "Ajo", peso: 1000, precio: 120.00 },
{ nombre: "Ajonjoli", peso: 1000, precio: 50.00 },
{ nombre: "Albahaca", peso: 1000, precio: 200.00 },
{ nombre: "Almendra entera", peso: 1000, precio: 190.00 },
{ nombre: "Almendra fileteada", peso: 1000, precio: 180.00 },
{ nombre: "Almendra polvo", peso: 1000, precio: 200.00 },
{ nombre: "Amaranto", peso: 1000, precio: 80.00 },
{ nombre: "Anis", peso: 1000, precio: 300.00 },
{ nombre: "Arandanos", peso: 1000, precio: 120.00 },
{ nombre: "Avellanas", peso: 1000, precio: 100.00 },
{ nombre: "Avena", peso: 1000, precio: 20.00 },
{ nombre: "Azahar", peso: 1000, precio: 200.00 },
{ nombre: "Azucar", peso: 1000, precio: 21.00 },
{ nombre: "Azúcar", peso: 1000, precio: 21.00 },
{ nombre: "Azucar glass", peso: 1000, precio: 38.00 },
{ nombre: "Azucar mascabado", peso: 1000, precio: 38.00 },
{ nombre: "Azucar morena", peso: 1000, precio: 38.00 },
{ nombre: "Bicarbonato", peso: 1000, precio: 35.00 },
{ nombre: "Cacahuate", peso: 1000, precio: 70.00 },
{ nombre: "Café", peso: 1000, precio: 270.00 },
{ nombre: "Café descafeinado", peso: 1000, precio: 250.00 },
{ nombre: "Cafe soluble", peso: 1000, precio: 320.00 },
{ nombre: "Canela", peso: 1000, precio: 100.00 },
{ nombre: "Capacillo chico", peso: 100, precio: 300.00 },
{ nombre: "Capacillo grande", peso: 100, precio: 500.00 },
{ nombre: "Capacillo panettone cuarto", peso: 100, precio: 600.00 },
{ nombre: "Capacillo panettone grande", peso: 100, precio: 1000.00 },
{ nombre: "Capacillo panettone mediano", peso: 100, precio: 800.00 },
{ nombre: "Capacillo panettone mini", peso: 100, precio: 250.00 },
{ nombre: "Capacillos", peso: 100, precio: 40.00 },
{ nombre: "Cardamomo", peso: 1000, precio: 600.00 },
{ nombre: "Cebada entera", peso: 1000, precio: 20.00 },
{ nombre: "Cereza", peso: 1000, precio: 160.00 },
{ nombre: "Chai", peso: 1000, precio: 1300.00 },
{ nombre: "Chiles vinagre", peso: 1000, precio: 150.00 },
{ nombre: "Chipotle", peso: 1000, precio: 40.00 },
{ nombre: "Chochitos", peso: 1000, precio: 60.00 },
{ nombre: "Chocolate blanco", peso: 1000, precio: 300.00 },
{ nombre: "Chocolate rito", peso: 1000, precio: 250.00 },
{ nombre: "Chocolate turin", peso: 1000, precio: 260.00 },
{ nombre: "Chocolate Xofia", peso: 1000, precio: 430.00 },
{ nombre: "Clara", peso: 1000, precio: 45.00 },
{ nombre: "Clavo", peso: 1000, precio: 500.00 },
{ nombre: "Coco", peso: 1000, precio: 120.00 },
{ nombre: "Cocoa", peso: 1000, precio: 90.00 },
{ nombre: "Colorante", peso: 1000, precio: 900.00 },
{ nombre: "Crema", peso: 1000, precio: 65.00 },
{ nombre: "Crema batir", peso: 1000, precio: 110.00 },
{ nombre: "Crema cacahuate", peso: 1000, precio: 80.00 },
{ nombre: "Durazno", peso: 1000, precio: 70.00 },
{ nombre: "Edulcorante", peso: 1000, precio: 300.00 },
{ nombre: "Espinacas", peso: 1000, precio: 50.00 },
{ nombre: "Eureka", peso: 1000, precio: 65.00 },
{ nombre: "Fajilla", peso: 1000, precio: 300.00 },
{ nombre: "Fecula maiz", peso: 1000, precio: 43.00 },
{ nombre: "Frutos secos", peso: 1000, precio: 180.00 },
{ nombre: "Galleta frappe", peso: 1, precio: 2.20 },
{ nombre: "Golden milk", peso: 1000, precio: 1300.00 },
{ nombre: "Gouda", peso: 1000, precio: 150.00 },
{ nombre: "Grenetina", peso: 1000, precio: 350.00 },
{ nombre: "Harina", peso: 1000, precio: 19.50 },
{ nombre: "Harina cebada", peso: 1000, precio: 40.00 },
{ nombre: "Harina centeno", peso: 1000, precio: 40.00 },
{ nombre: "Harina integral", peso: 1000, precio: 21.00 },
{ nombre: "Hielo", peso: 5000, precio: 40.00 },
{ nombre: "Hielo café", peso: 5, precio: 5.00 },
{ nombre: "Hierbas", peso: 1000, precio: 115.00 },
{ nombre: "Higo", peso: 1000, precio: 140.00 },
{ nombre: "Huevo", peso: 1000, precio: 45.00 },
{ nombre: "Jamon", peso: 1000, precio: 180.00 },
{ nombre: "Jarabe", peso: 1000, precio: 170.00 },
{ nombre: "Lavanda", peso: 1000, precio: 40.00 },
{ nombre: "Leche", peso: 1000, precio: 23.00 },
{ nombre: "Leche condensada", peso: 1000, precio: 65.00 },
{ nombre: "Leche dorada", peso: 1000, precio: 1000.00 },
{ nombre: "Leche en polvo", peso: 1000, precio: 60.00 },
{ nombre: "Levadura", peso: 1000, precio: 88.00 },
{ nombre: "Limon confitado", peso: 1000, precio: 120.00 },
{ nombre: "Linaza", peso: 1000, precio: 22.00 },
{ nombre: "Longaniza", peso: 1000, precio: 120.00 },
{ nombre: "Mano de obra", peso: 12, precio: 11.25 },
{ nombre: "Mantequilla", peso: 1000, precio: 160.00 },
{ nombre: "Mantequilla de empaste", peso: 1000, precio: 160.00 },
{ nombre: "Manzana", peso: 1000, precio: 35.00 },
{ nombre: "Manzana deshidratada", peso: 1000, precio: 230.00 },
{ nombre: "Matcha", peso: 1000, precio: 1900.00 },
{ nombre: "Mayonesa", peso: 1000, precio: 80.00 },
{ nombre: "Mazapan", peso: 1000, precio: 100.00 },
{ nombre: "Miel", peso: 1000, precio: 140.00 },
{ nombre: "Mijo", peso: 1000, precio: 26.00 },
{ nombre: "Mole", peso: 1000, precio: 110.00 },
{ nombre: "Mostaza", peso: 1000, precio: 140.00 },
{ nombre: "Mozarella", peso: 1000, precio: 120.00 },
{ nombre: "Naranja confitada", peso: 1000, precio: 260.00 },
{ nombre: "Nata", peso: 1000, precio: 160.00 },
{ nombre: "Nuez castilla", peso: 1000, precio: 180.00 },
{ nombre: "Nuez pecana", peso: 1000, precio: 260.00 },
{ nombre: "Pan molido", peso: 1000, precio: 90.00 },
{ nombre: "Panela", peso: 1000, precio: 120.00 },
{ nombre: "Parmesano", peso: 1000, precio: 220.00 },
{ nombre: "Pasas", peso: 1000, precio: 65.00 },
{ nombre: "Pasas rubias", peso: 1000, precio: 120.00 },
{ nombre: "Pepperoni", peso: 1000, precio: 160.00 },
{ nombre: "Piloncillo", peso: 1000, precio: 43.00 },
{ nombre: "Pinole", peso: 1000, precio: 70.00 },
{ nombre: "Pollo entero", peso: 800, precio: 140.00 },
{ nombre: "Pollo pechuga", peso: 800, precio: 160.00 },
{ nombre: "Popote", peso: 2000, precio: 600.00 },
{ nombre: "Quesillo", peso: 1000, precio: 150.00 },
{ nombre: "Queso pomas", peso: 1000, precio: 90.00 },
{ nombre: "Queso cotija", peso: 1000, precio: 130.00 },
{ nombre: "Queso crema", peso: 1000, precio: 130.00 },
{ nombre: "Rajas", peso: 1000, precio: 30.00 },
{ nombre: "Ralladura naranja", peso: 1000, precio: 1458.00 },
{ nombre: "Romero", peso: 1000, precio: 160.00 },
{ nombre: "Romero / orégano", peso: 1000, precio: 30.00 },
{ nombre: "Ron", peso: 1000, precio: 200.00 },
{ nombre: "Royal", peso: 1000, precio: 35.00 },
{ nombre: "Royal icing", peso: 1000, precio: 120.00 },
{ nombre: "Sal", peso: 1000, precio: 8.00 },
{ nombre: "Sal de grano", peso: 1000, precio: 30.00 },
{ nombre: "Salchicha", peso: 1000, precio: 80.00 },
{ nombre: "Salsa tomate", peso: 1000, precio: 30.00 },
{ nombre: "Semillas girasol", peso: 1000, precio: 70.00 },
{ nombre: "Semillas varias", peso: 1000, precio: 55.00 },
{ nombre: "Servilleta", peso: 500, precio: 36.00 },
{ nombre: "Tapa chica", peso: 1000, precio: 900.00 },
{ nombre: "Tapa cristal", peso: 1000, precio: 1000.00 },
{ nombre: "Tapa grande", peso: 1000, precio: 900.00 },
{ nombre: "Té", peso: 20, precio: 120.00 },
{ nombre: "Tisana", peso: 1000, precio: 900.00 },
{ nombre: "Tortillas de harina", peso: 1000, precio: 25.00 },
{ nombre: "Trigo entero", peso: 1000, precio: 22.00 },
{ nombre: "Vainilla", peso: 1000, precio: 30.00 },
{ nombre: "Vaso chico", peso: 1000, precio: 1200.00 },
{ nombre: "Vaso cristal", peso: 1000, precio: 1000.00 },
{ nombre: "Vaso grande", peso: 1000, precio: 1200.00 },
{ nombre: "Yema", peso: 1000, precio: 45.00 },

    
// Frutas y verduras
{ nombre: "Jitomate", peso: 1000, precio: 45.00 },
    // Rellenos
    { nombre: "Relleno de jamon", peso: 1000, precio: 92 },
    { nombre: "Relleno de espinacas", peso: 1000, precio: 63.5 },
    { nombre: "Relleno Tarta tatin", peso: 1000, precio: 49.15 },
    { nombre: "Crema pastelera", peso: 1400, precio: 43.69 },
    { nombre: "Relleno Quiche", peso: 1500, precio: 100.30 },
    { nombre: "Relleno rehilete", peso: 733, precio: 74.56 },
    { nombre: "Relleno strudel", peso: 1400, precio: 101.02 },
    { nombre: "Relleno garra oso", peso: 1000, precio: 26.16 },
    { nombre: "Relleno cocoa romero", peso: 230, precio: 15.90 },
    { nombre: "Quesito", peso: 1300, precio: 111.40 },
    { nombre: "Relleno Strudel durazno", peso: 1400, precio: 139.02 },
    { nombre: "Relleno guayaba", peso: 700, precio: 2.10 },
    { nombre: "Mermelada fresa", peso: 650, precio: 39.15 },
    { nombre: "Tapa mazapan", peso: null, precio: 14.85 },
    { nombre: "Tapa chocolate", peso: null, precio: 14.85 },
    { nombre: "Crema diplomatica", peso: 550, precio: 38.37 },
    { nombre: "Mermelada mandarina", peso: 600, precio: 39.15 },
    { nombre: "Relleno mandarina", peso: 1200, precio: 82.36 },
    { nombre: "Relleno camote", peso: 3000, precio: 231.20 },

    // Frutas y verduras
    { nombre: "Aguacate", peso: 1000, precio: 95 },
    { nombre: "Blueberry", peso: 1000, precio: 200 },
    { nombre: "Cebolla", peso: 1000, precio: 30 },
    { nombre: "Cebolla morada", peso: 1000, precio: 40 },
    { nombre: "Chile serrano", peso: 1000, precio: 30 },
    { nombre: "Cilantro", peso: 1000, precio: 50 },
    { nombre: "Frambuesa", peso: 1000, precio: 200 },
    { nombre: "Fresa", peso: 1000, precio: 60 },
    { nombre: "Jengibre", peso: 1000, precio: 80 },
    { nombre: "Jitomate", peso: 1000, precio: 30 },
    { nombre: "Lechuga", peso: 1000, precio: 35 },
    { nombre: "Papa", peso: 1000, precio: 30 },
    { nombre: "Tomate", peso: 1000, precio: 85 },
    { nombre: "Tomatillo", peso: 1000, precio: 30 },
    { nombre: "Zanahoria", peso: 1000, precio: 30 },
    { nombre: "Zarzamora", peso: 1000, precio: 30 },
    { nombre: "Betabel", peso: 1000, precio: 40 },
    { nombre: "Mandarina", peso: 1000, precio: 60 },
    { nombre: "Guayaba", peso: 1000, precio: 30 },
    { nombre: "Camote", peso: 1000, precio: 90 }

    
];

document.addEventListener("DOMContentLoaded", () => {
    const btnAgregar = document.querySelector(".btn-agregar");
    const filasContenedor = document.getElementById("filas");
    const btnCotizacion = document.querySelector(".btn-cotizacion");

    // 🔹 Campos nuevos
    const inputPiezas = document.querySelector(".input-piezas");
    const inputTiempo = document.querySelector(".input-tiempo");
    const textoCostoReceta = document.querySelector(".costo-receta");
    const textoPesoTotal = document.querySelector(".peso-total");
    const textoPrecioSugerido = document.querySelector(".precio-sugerido");

    function calcularTotalesGlobales() {
      let sumaTotal = 0;
      let sumaCantidadReceta = 0;

      document.querySelectorAll(".fila").forEach(fila => {
        const total = parseFloat(fila.querySelector("input:nth-child(5)").value) || 0;
        const cantidadReceta = parseFloat(fila.querySelector("input:nth-child(4)").value) || 0;
        sumaTotal += total;
        sumaCantidadReceta += cantidadReceta;
      });

      // Mostrar costo y peso total
      textoCostoReceta.textContent = `Costo de receta: $${sumaTotal.toFixed(2)}`;
      textoPesoTotal.textContent = `Peso total de receta: ${sumaCantidadReceta.toFixed(2)} g`;

      // Calcular precio sugerido si hay piezas y tiempo
      const piezas = parseFloat(inputPiezas.value) || 0;
      const tiempo = parseFloat(inputTiempo.value) || 0;

      if (piezas > 0) {
        const costoPorPieza = (sumaTotal + tiempo) / piezas;
        const precio35 = costoPorPieza / 0.35;
        const precio30 = costoPorPieza / 0.30;

        textoPrecioSugerido.textContent =
          `Precio sugerido de venta de : $${precio35.toFixed(2)}  a $${precio30.toFixed(2)} `;
      } else {
        textoPrecioSugerido.textContent = "Precio sugerido de venta:";
      }
    }

    function activarAutocompletado(fila) {
      const inputNombre = fila.querySelector("input:nth-child(1)");
      const inputCantidad = fila.querySelector("input:nth-child(2)");
      const inputPrecio = fila.querySelector("input:nth-child(3)");
      const inputCantidadReceta = fila.querySelector("input:nth-child(4)");
      const inputTotal = fila.querySelector("input:nth-child(5)");

      inputTotal.readOnly = true;

      inputNombre.addEventListener("change", () => {
        const valor = inputNombre.value.trim().toLowerCase();
        const encontrado = ingredientes.find(i => i.nombre.toLowerCase() === valor);

        if (encontrado) {
          inputNombre.value = encontrado.nombre;
          inputCantidad.value = encontrado.peso;
          inputPrecio.value = encontrado.precio;

          inputCantidad.readOnly = true;
          inputPrecio.readOnly = true;

          const cantidadReceta = parseFloat(inputCantidadReceta.value) || 0;
          const total = (encontrado.precio / encontrado.peso) * cantidadReceta;
          inputTotal.value = total.toFixed(2);
          calcularTotalesGlobales();
        }
      });

      inputCantidadReceta.addEventListener("input", () => {
        const cantidad = parseFloat(inputCantidad.value) || 0;
        const precio = parseFloat(inputPrecio.value) || 0;
        const cantidadReceta = parseFloat(inputCantidadReceta.value) || 0;

        if (cantidad > 0 && precio > 0) {
          const total = (precio / cantidad) * cantidadReceta;
          inputTotal.value = total.toFixed(2);
          calcularTotalesGlobales();
        }
      });
    }

    activarAutocompletado(document.querySelector(".fila"));

    btnAgregar.addEventListener("click", () => {
      const filaOriginal = document.querySelector(".fila");
      const nuevaFila = filaOriginal.cloneNode(true);

      nuevaFila.querySelectorAll("input").forEach(input => {
        input.value = "";
        input.readOnly = false;
      });

      nuevaFila.querySelector("input:nth-child(5)").readOnly = true;
      filasContenedor.appendChild(nuevaFila);
      activarAutocompletado(nuevaFila);
    });

    // 🔹 Recalcular cuando cambien piezas o tiempo
    inputPiezas.addEventListener("input", calcularTotalesGlobales);
    inputTiempo.addEventListener("input", calcularTotalesGlobales);

    
  
btnCotizacion.addEventListener("click", () => {
  const nombreReceta = document.getElementById("nombre-receta")?.value.trim() || "Cotización";

  const ingredientesIngresados = [];
  document.querySelectorAll(".fila").forEach(fila => {
    const nombre = fila.querySelector(".input-nombre").value.trim();
    const cantidadReceta = parseFloat(fila.querySelector(".input-cantidad-receta").value) || 0;
    if (nombre && cantidadReceta > 0) {
      ingredientesIngresados.push({ nombre, cantidadReceta });
    }
  });

  calcularTotalesGlobales();

  const main = document.querySelector("main");
  main.innerHTML = "";

  const resultados = document.createElement("section");
  resultados.classList.add("resultados");

  const titulo = document.createElement("h2");
  titulo.textContent = nombreReceta;
  resultados.appendChild(titulo);

  const listaResultados = document.createElement("ul");
  listaResultados.classList.add("lista-resultados");

  ingredientesIngresados.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} → ${item.cantidadReceta} g`;
    listaResultados.appendChild(li);
  });

  resultados.appendChild(listaResultados);

  const resumenFinal = document.createElement("div");
  resumenFinal.classList.add("resumen-final");

  const costo = document.createElement("p");
  costo.textContent = textoCostoReceta.textContent;

  const peso = document.createElement("p");
  peso.textContent = textoPesoTotal.textContent;

  const precio = document.createElement("p");
  precio.textContent = textoPrecioSugerido.textContent;

  resumenFinal.appendChild(costo);
  resumenFinal.appendChild(peso);
  resumenFinal.appendChild(precio);

  // 🔹 Crear botón PDF dentro del resumen
  const botonPDF = document.createElement("button");
  botonPDF.textContent = "Generar PDF";
  botonPDF.classList.add("btn-pdf");
  resumenFinal.appendChild(botonPDF);

  // 🔹 Evento para generar PDF
  botonPDF.addEventListener("click", () => {
  const nombreArchivo = nombreReceta || "cotizacion";
  const elemento = resultados;

  html2canvas(elemento, { scale: 2 }).then(canvas => {
    const imgData = canvas.toDataURL("image/png");
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "letter"); // 🔹 tamaño carta

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth - 20;
    const imgHeight = canvas.height * imgWidth / canvas.width;

    let position = 10;
    let heightLeft = imgHeight;

    // 🔹 Agregar imagen en varias páginas si excede el tamaño carta
    pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`${nombreArchivo}.pdf`);
  }).catch(err => {
    console.error("Error al generar PDF:", err);
  });
});

  resultados.appendChild(resumenFinal);
  main.appendChild(resultados);
});

});
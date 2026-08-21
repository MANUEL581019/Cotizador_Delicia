const ingredientes = [
 
{ nombre: "Aceite", peso: 866, precio: 37.50 },
{ nombre: "Aceite oliva", peso: 1000, precio: 150.00 },
{ nombre: "Aceituna negra", peso: 1000, precio: 190.00 },
{ nombre: "Achiote", peso: 1000 },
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
{ nombre: "Azucar glass", peso: 1000, precio: 38.00 },
{ nombre: "Azucar mascabado", peso: 1000, precio: 38.00 },
{ nombre: "Azucar morena", peso: 1000, precio: 38.00 },
{ nombre: "Bicarbonato", peso: 1000, precio: 35.00 },
{ nombre: "Cacahuate", peso: 1000, precio: 70.00 },
{ nombre: "Café", peso: 1000, precio: 270.00 },
{ nombre: "Café descafeinado", peso: 1000, precio: 250.00 },
{ nombre: "Cafe soluble", peso: 1000, precio: 320.00 },
{ nombre: "Canela", peso: 1000, precio: 100.00 },
{ nombre: "Capacillo chico", peso: 100, precio: 50.00 },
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
{ nombre: "Chochitos", peso: 1000, precio: 80.00 },
{ nombre: "Chocolate blanco", peso: 1000, precio: 300.00 },
{ nombre: "Chocolate rito", peso: 1000, precio: 250.00 },
{ nombre: "Chocolate turin", peso: 1000, precio: 430.00 },
{ nombre: "Chocolate Xofia", peso: 1000, precio: 360.00 },
{ nombre: "Clara", peso: 1000, precio: 45.00 },
{ nombre: "Clavo", peso: 1000, precio: 500.00 },
{ nombre: "Coco", peso: 1000, precio: 120.00 },
{ nombre: "Cocoa", peso: 1000, precio: 90.00 },
{ nombre: "Colorante", peso: 1000, precio: 900.00 },
{ nombre: "Crema", peso: 1000, precio: 65.00 },
{ nombre: "Crema batida", peso: 1000, precio: 90.00 },
{ nombre: "Crema batir", peso: 1000, precio: 110.00 },
{ nombre: "Crema cacahuate", peso: 1000, precio: 80.00 },
{ nombre: "Durazno", peso: 1000, precio: 70.00 },
{ nombre: "Edulcorante", peso: 1000, precio: 300.00 },
{ nombre: "Espinacas", peso: 1000, precio: 50.00 },
{ nombre: "Eureka", peso: 1000, precio: 65.00 },
{ nombre: "Expreso", peso: 60, precio: 6.40 },
{ nombre: "Fajilla", peso: 1000, precio: 300.00 },
{ nombre: "Fecula maiz", peso: 1000, precio: 43.00 },
{ nombre: "Frutos secos", peso: 1000, precio: 180.00 },
{ nombre: "Galleta frappe", peso: 1, precio: 2.20 },
{ nombre: "Galletas maria", peso: 170, precio: 12.00 },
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
{ nombre: "Leche evaporada", peso: 1000, precio: 45.00 },
{ nombre: "Levadura", peso: 1000, precio: 88.00 },
{ nombre: "Limon confitado", peso: 1000, precio: 120.00 },
{ nombre: "Linaza", peso: 1000, precio: 22.00 },
{ nombre: "Longaniza", peso: 1000, precio: 120.00 },
{ nombre: "Yema", peso: 1000, precio: 45.00 },
{ nombre: "Mano de obra", peso: 12, precio: 11.25 },
{ nombre: "Mantequilla", peso: 1000, precio: 165.00 },
{ nombre: "Mantequilla de empaste", peso: 1000, precio: 165.00 },
{ nombre: "Manzana", peso: 1000, precio: 35.00 },
{ nombre: "Manzana deshidratada", peso: 1000, precio: 230.00 },
{ nombre: "Mascarpone", peso: 453, precio: 152.00 },
{ nombre: "Matcha", peso: 1000, precio: 1900.00 },
{ nombre: "Mayonesa", peso: 1000, precio: 80.00 },
{ nombre: "Mazapan", peso: 1000, precio: 100.00 },
{ nombre: "Mermelada de frambruesa", peso: 1000, precio: 64.00 },
{ nombre: "Mermelada de frutos rojos", peso: 1000, precio: 150.00 },
{ nombre: "Mermelada chabacano", peso: 1000, precio: 150.00 },
{ nombre: "Miel", peso: 1000, precio: 140.00 },
{ nombre: "Mijo", peso: 1000, precio: 26.00 },
{ nombre: "Molde hoja", peso: 1, precio: 4.00 },
{ nombre: "Mole", peso: 1000, precio: 110.00 },
{ nombre: "Mostaza", peso: 1000, precio: 140.00 },
{ nombre: "Mozarella", peso: 1000, precio: 120.00 },
{ nombre: "Naranja confitada", peso: 1000, precio: 260.00 },
{ nombre: "Nata", peso: 1000, precio: 160.00 },
{ nombre: "Nuez castilla", peso: 1000, precio: 180.00 },
{ nombre: "Nuez pecana", peso: 1000, precio: 260.00 },
{ nombre: "Pan molido", peso: 1000, precio: 50.00 },
{ nombre: "Panela", peso: 1000, precio: 120.00 },
{ nombre: "Parmesano", peso: 1000, precio: 220.00 },
{ nombre: "Pasas", peso: 1000, precio: 65.00 },
{ nombre: "Pasas rubias", peso: 1000, precio: 120.00 },
{ nombre: "Pepperoni", peso: 1000, precio: 160.00 },
{ nombre: "Piloncillo", peso: 1000, precio: 43.00 },
{ nombre: "Pinole", peso: 1000, precio: 70.00 },
{ nombre: "Pistache", peso: 1000, precio: 500.00 },
{ nombre: "Pollo entero", peso: 800, precio: 140.00 },
{ nombre: "Pollo pechuga", peso: 800, precio: 160.00 },
{ nombre: "Popote", peso: 2000, precio: 600.00 },
{ nombre: "Quesillo", peso: 1000, precio: 150.00 },
{ nombre: "Queso cotija", peso: 1000, precio: 130.00 },
{ nombre: "Queso crema", peso: 1000, precio: 130.00 },
{ nombre: "Queso pomas", peso: 1000, precio: 90.00 },
{ nombre: "Rajas", peso: 1000, precio: 30.00 },
{ nombre: "Ralladura de naranja", peso: 1000, precio: 1458.00 },
{ nombre: "Relleno jamón que", peso: 1000, precio: 92.00 },
{ nombre: "Relleno espinacas", peso: 1000, precio: 63.50 },
{ nombre: "Requeson", peso: 1000, precio: 70.00 },
{ nombre: "Romero", peso: 1000, precio: 160.00 },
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
{ nombre: "Tocino", peso: 1000, precio: 400.00 },
{ nombre: "Tortillas de harina", peso: 1000, precio: 25.00 },
{ nombre: "Trigo entero", peso: 1000, precio: 22.00 },
{ nombre: "Vainilla", peso: 1000, precio: 30.00 },
{ nombre: "Vaso chico", peso: 1000, precio: 1200.00 },
{ nombre: "Vaso cristal", peso: 1000, precio: 1000.00 },
{ nombre: "Vaso grande", peso: 1000, precio: 1200.00 },
{ nombre: "Vinagre", peso: 1000, precio: 35.00 },
{ nombre: "Yema", peso: 1000, precio: 45.00 },
{ nombre: "Yogurth", peso: 1000, precio: 49.00 },


    
// Frutas y verduras

{ nombre: "Aguacate", peso: 1000, precio: 95.00 },
{ nombre: "Albahaca", peso: 1000, precio: 120.00 },
{ nombre: "Betabel", peso: 1000, precio: 40.00 },
{ nombre: "Blueberry", peso: 1000, precio: 200.00 },
{ nombre: "Calabaza", peso: 1000, precio: 90.00 },
{ nombre: "Calabaza castilla", peso: 1246, precio: 120.00 },
{ nombre: "Camote", peso: 1000, precio: 90.00 },
{ nombre: "Cebolla", peso: 1000, precio: 30.00 },
{ nombre: "Cebolla", peso: 1000, precio: 30.00 },
{ nombre: "Cebolla morada", peso: 1000, precio: 40.00 },
{ nombre: "Cereza", peso: 1000, precio: 160.00 },
{ nombre: "Chabacano", peso: 1000, precio: 120.00 },
{ nombre: "Chile serrano", peso: 1000, precio: 30.00 },
{ nombre: "Cilantro", peso: 1000, precio: 50.00 },
{ nombre: "Elote", peso: 1000, precio: 60.00 },
{ nombre: "Espinacas", peso: 1000, precio: 60.00 },
{ nombre: "Frambuesa", peso: 1000, precio: 200.00 },
{ nombre: "Fresa", peso: 1000, precio: 60.00 },
{ nombre: "Guayaba", peso: 1000, precio: 50.00 },
{ nombre: "Jengibre", peso: 1000, precio: 80.00 },
{ nombre: "Jitomate", peso: 1000, precio: 30.00 },
{ nombre: "Lechuga", peso: 1000, precio: 35.00 },
{ nombre: "Limon", peso: 1000, precio: 40.00 },
{ nombre: "Mandarina", peso: 1000, precio: 60.00 },
{ nombre: "Mango", peso: 1000, precio: 45.00 },
{ nombre: "Naranja", peso: 1000, precio: 35.00 },
{ nombre: "Oregano", peso: 1000, precio: 40.00 },
{ nombre: "Papa", peso: 1000, precio: 35.00 },
{ nombre: "Pepino", peso: 1000, precio: 30.00 },
{ nombre: "Piña", peso: 1000, precio: 85.00 },
{ nombre: "Platano", peso: 1000, precio: 35.00 },
{ nombre: "Tomate", peso: 1000, precio: 30.00 },
{ nombre: "Tomatillo", peso: 1000, precio: 30.00 },
{ nombre: "Uva", peso: 1000, precio: 130.00 },
{ nombre: "Zanahoria", peso: 1000, precio: 30.00 },
{ nombre: "Zarzamora", peso: 1000, precio: 200.00 },


    // Rellenos Dulce
    { nombre: "Relleno Tarta tatin", peso: 1000, precio: 51.05 },
{ nombre: "Crema pastelera", peso: 1400, precio: 38.59 },
{ nombre: "Relleno Quiche", peso: 1500, precio: 100.30 },
{ nombre: "Relleno rehilete", peso: 733, precio: 73.17 },
{ nombre: "Relleno strudel", peso: 1400, precio: 101.32 },
{ nombre: "Relleno garra oso", peso: 1000, precio: 82.67 },
{ nombre: "Relleno cocoa romero", peso: 230, precio: 15.90 },
{ nombre: "Quesito", peso: 1300, precio: 141.40 },
{ nombre: "Strudel durazno", peso: 1400, precio: 135.32 },
{ nombre: "Relleno guayaba", peso: 1200, precio: 106.80 },
{ nombre: "Mermelada fresa", peso: 650, precio: 39.15 },
{ nombre: "Crema diplomatica", peso: 550, precio: 37.46 },
{ nombre: "Mermelada mandarina", peso: 600, precio: 39.15 },
{ nombre: "Relleno mandarina", peso: 1200, precio: 80.87 },
{ nombre: "Relleno camote", peso: 3000, precio: 244.20 },
{ nombre: "Mezcla nueces", peso: 400, precio: 70.00 },
{ nombre: "Relleno chai", peso: 432, precio: 80.77 },
{ nombre: "Relleno panettone", peso: 900, precio: 157.05 },
{ nombre: "Relleno calabaza", peso: 1500, precio: 114.80 },
{ nombre: "Relleno queso calabaza", peso: 1700, precio: 73.17 },
{ nombre: "Relleno piña", peso: 1100, precio: 89.20 },
{ nombre: "Relleno nuez", peso: 500, precio: 84.09 },
{ nombre: "Relleno queso limon", peso: 1400, precio: 156.75 },
{ nombre: "Mermelada chabacano", peso: 750, precio: 75.15 },
{ nombre: "Relleno rol calabaza", peso: 535, precio: 48.47 },
{ nombre: "Relleno panettone chocolate", peso: 900, precio: 237.00 },
{ nombre: "Relleno blueberry", peso: 300, precio: 63.49 },
{ nombre: "Relleno blanco tronco", peso: 570, precio: 56.22 },
{ nombre: "Relleno panettone chai", peso: 900, precio: 196.00 },
{ nombre: "Relleno cheesecake mango", peso: 3620, precio: 305.98 },
{ nombre: "Crema diplomática", peso: 548, precio: 37.46 },
{ nombre: "Relleno bruce", peso: 1150, precio: 110.66 },
{ nombre: "Relleno tarta de queso", peso: 1220, precio: 84.55 },
{ nombre: "Mermelada de naranja", peso: 320, precio: 36.48 },
{ nombre: "Crema chantilly", peso: 700, precio: 65.90 },
{ nombre: "Tiramisu relleno", peso: 1436, precio: 168.47 },
{ nombre: "Betun queso", peso: 700, precio: 105.71 },
{ nombre: "Remojo de pistache", peso: 522, precio: 34.60 },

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
    { nombre: "Camote", peso: 1000, precio: 90 },

    // Masas 
    { nombre: "Fermento", peso: 1, precio: 0.0135 },
{ nombre: "Masa cuerno", peso: 1, precio: 0.0600 },
{ nombre: "Masa concha", peso: 1, precio: 0.0535 },
{ nombre: "Masa garra", peso: 1, precio: 0.0543 },
{ nombre: "Masa baguette", peso: 1, precio: 0.0150 },
{ nombre: "Masa panettone", peso: 1, precio: 0.0553 },
{ nombre: "Masa fruit cake", peso: 1, precio: 0.1188 },
{ nombre: "Masa caja", peso: 1, precio: 0.0226 },
{ nombre: "Masa empanada argentina", peso: 1, precio: 0.0352 },
{ nombre: "Masa focaccia", peso: 1, precio: 0.0249 },
{ nombre: "Masa integral", peso: 1, precio: 0.0154 },
{ nombre: "Masa colchon", peso: 1, precio: 0.0376 },
{ nombre: "Masa galleta canela integral", peso: 1, precio: 0.0655 },
{ nombre: "Masa cubilete", peso: 1, precio: 0.0605 },
{ nombre: "Masa panettone chocolate", peso: 1, precio: 0.0583 },
{ nombre: "Bizcochuelo chocolate", peso: 1, precio: 0.0675 },
{ nombre: "Masa panettone chai", peso: 1, precio: 0.0617 },
{ nombre: "Masa papa tocino", peso: 1, precio: 0.1540 },
{ nombre: "Bizcocho chocolate", peso: 1, precio: 0.0566 },
{ nombre: "Base cheesecake", peso: 1, precio: 0.1117 },
{ nombre: "Masa rehilete", peso: 1, precio: 0.0661 },
{ nombre: "Masa tarta chocolate", peso: 1, precio: 0.0663 },
{ nombre: "Bizcocho bruce", peso: 1, precio: 0.0416 },
{ nombre: "Base tarta de requeson", peso: 1, precio: 0.0632 },
{ nombre: "Bizcocho japonés", peso: 1, precio: 0.0514 },
{ nombre: "Bizcocho de pistache", peso: 1, precio: 0.1050 },
{ nombre: "Masa garibaldi", peso: 1, precio: 0.1082 }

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
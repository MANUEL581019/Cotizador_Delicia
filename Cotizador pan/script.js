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
  { nombre: "Anis", peso: 1000, precio: 300.00 }
];

document.addEventListener("DOMContentLoaded", () => {
  const btnAgregar = document.querySelector(".btn-agregar");
  const filasContenedor = document.getElementById("filas");
  const botonPDF = document.querySelector(".btn-pdf");

  function activarAutocompletado(fila) {
    const inputNombre = fila.querySelector("input:nth-child(1)");
    const inputCantidad = fila.querySelector("input:nth-child(2)");
    const inputPrecio = fila.querySelector("input:nth-child(3)");
    const inputCantidadReceta = fila.querySelector("input:nth-child(4)");
    const inputTotal = fila.querySelector("input:nth-child(5)");

    inputNombre.addEventListener("change", () => {
      const valor = inputNombre.value.trim().toLowerCase();
      const encontrado = ingredientes.find(i => i.nombre.toLowerCase() === valor);

      if (encontrado) {
        inputNombre.value = encontrado.nombre;
        inputCantidad.value = encontrado.peso;
        inputPrecio.value = encontrado.precio;

        inputCantidad.readOnly = true;
        inputPrecio.readOnly = true;
        inputCantidadReceta.readOnly = true;
        inputTotal.readOnly = true;

        inputTotal.value = encontrado.precio.toFixed(2);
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

    filasContenedor.appendChild(nuevaFila);
    activarAutocompletado(nuevaFila);
  });

  // 🔹 Generar PDF en Chrome
  botonPDF.addEventListener("click", () => {
    const nombreDelPan = document.getElementById("nombre-receta")?.value.trim() || "cotizador";
    html2canvas(document.querySelector("main")).then(canvas => {
      const imgData = canvas.toDataURL("image/png");
      const { jsPDF } = window.jspdf; // importante en Chrome
      const pdf = new jsPDF("p", "mm", "a4");

      const imgWidth = 190;
      const imgHeight = canvas.height * imgWidth / canvas.width;

      pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
      pdf.save(`${nombreDelPan}.pdf`);
    });
  });
  });
let seleccionadas = 0;
let boton = document.getElementById("btnComprar");
let contador = document.getElementById("cantidadSeleccionados");

for (let i = 1; i <=232 ; i++) {

let casilla = document.createElement("contenedor");
casilla.classList.add("escenario");
casilla.textContent = i;
casilla.addEventListener("click", function() {

    if (casilla.classList.contains("cantidadSeleccionados")) {
        casilla.classList.remove("cantidadSeleccionados");
        seleccionadas--;
        contador.textContent = seleccionadas;
    }

    else if (seleccionadas < 6) {
        casilla.classList.add("cantidadSeleccionados");
        seleccionadas++;
        contador.textContent = seleccionadas;
    }

    else {
        alert("Capacidad llena solo puede seleccionar 6 sillas.")
    }
});

boton.appendChild(escenario);
}

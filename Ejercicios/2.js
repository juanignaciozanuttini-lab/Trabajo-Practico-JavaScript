const $botonComprar = document.querySelector('.card button');
const $circulo = document.querySelector('.circulo');
const $precioSillaLiving = document.querySelector('.card span');

let cantidadProductos = 0;

const precio = Number($precioSillaLiving.textContent);

let totalCompra = 0;

const $elementoTotal = document.querySelector('.total');

$botonComprar.addEventListener("click", function () {
    cantidadProductos++;
    $circulo.textContent = cantidadProductos;
    totalCompra += precio;
    $elementoTotal.textContent = totalCompra;
    $elementoTotal.textContent = "TOTAL: $" + totalCompra;
});

const $botonSacar = document.getElementById('sacarItem');

$botonSacar.addEventListener("click", function () {
    if (cantidadProductos > 0) {
        cantidadProductos--;
        $circulo.textContent = cantidadProductos;

        totalCompra -= precio;

        $elementoTotal.textContent = "TOTAL: $" + totalCompra;
    }
});
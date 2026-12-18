let usuarioAdministrador = "Cosme Fulanito";
let password = "Admin123";

let productos = [{
    nombre: "remera",
    precio: 2500,
    stock: 40,
}, {
    nombre: "buzo",
    precio: 5750,
    stock: 32,
}];

let usuarioIngresado = prompt("Ingrese su usuario");
let passWordIngresada = prompt("Ingrese su contraseña");

if (usuarioIngresado === usuarioAdministrador && passWordIngresada === password) {
    alert("Bienvenido, Administrador");

    let nombreProducto =prompt("Ingrese el nombre del producto");
    let precioProducto = Number(prompt("Ingrese el precio"));
    let stockProducto = Number(prompt("Ingrese el stock"));

    let nuevoProducto = {
        nombreProducto: nombreProducto,
        precio: precioProducto,
        stock: stockProducto,
    };

    productos.push(nuevoProducto);

    alert("Producto agregado correctamente");
} else {
    alert("Usuario o contraseña incorrecta");
}
console.log(productos);
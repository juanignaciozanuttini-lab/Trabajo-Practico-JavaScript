let producto = [{
    nombre: "agenda 2026",
    precio: 35000,
    stock: 100
}, {
    nombre: "cartuchera",
    precio: 11400,
    stock: 22
}, {
    nombre: "pluma",
    precio: 30000,
    stock: 3
}, {
    nombre: "crayones jumbo",
    precio: 4600,
    stock: 47
}, {
    nombre: "cuaderno a4",
    precio: 8100,
    stock: 111
}]

function modificarStock(nombreProducto, cantidad) {
    const encontrarProducto = producto.find(producto => producto.nombre === nombreProducto)
    encontrarProducto.stock = encontrarProducto.stock - cantidad;

    if (0 === encontrarProducto.stock) {

        return `Nos quedamos sin el producto ${nombreProducto}, reponer!`;
    } else {

        return `Cantidad restante del producto ${nombreProducto} : ${encontrarProducto.stock}`;
    }
}

console.log(modificarStock("pluma", 1));
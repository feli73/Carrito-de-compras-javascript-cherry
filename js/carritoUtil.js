

export function actualizarContadorCarrito() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let totalProductos = carrito.reduce((total, item) => total + (item.cantidad > 0 ? item.cantidad : 0), 0);

    const numeroCarrito = document.querySelector('.numero-carrito');
    if (numeroCarrito) {
        numeroCarrito.textContent = totalProductos;
        numeroCarrito.style.display = totalProductos > 0 ? "flex" : "none";
    }
}

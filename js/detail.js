document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    const footer = document.getElementById("footer-year");
    if (footer) {
      footer.textContent = `Derechos reservados © ${new Date().getFullYear()} | Desarrollado por flepsi`;
    }

    actualizarContadorCarrito();

    if (productId) {
        fetch(`https://dummyjson.com/products/${productId}`)
            .then(res => res.json())
            .then(producto => {
                mostrarDetalles(producto);
            })
            .catch(error => console.error("Error al obtener detalles:", error));
    }
});

function mostrarDetalles(producto) {
    const detalleSection = document.getElementById("detalleProducto");
    detalleSection.innerHTML = `
        <h2>${producto.title}</h2>
        <img src="${producto.thumbnail}" alt="${producto.title}">
        <p class='descripcion'>${producto.description}</p>
        <p><strong>Precio:</strong> $${producto.price}</p>
        <p class='cantidad'>Cantidad:</p>
        <p class='numero'>0</p>
        <br>
        <button class='sumar'>Sumar</button>
        <button class='restar'>Restar</button>
        <button id="agregarCarrito">Añadir al carrito</button>
    `;

    document.getElementById("agregarCarrito").addEventListener("click", () => {
        agregarAlCarrito(producto);
    });

    const numero = document.querySelector('.numero');
    const sumar = document.querySelector('.sumar');
    sumar.classList.add('boton-detail')
    const restar = document.querySelector('.restar');
    restar.classList.add('boton-restar')

    sumar.addEventListener('click', () => {
        numero.innerHTML = parseInt(numero.innerHTML) + 1;
    });

    restar.addEventListener('click', () => {
        if (parseInt(numero.innerHTML) > 0) {
            numero.innerHTML = parseInt(numero.innerHTML) - 1;
        }
    });
}

function agregarAlCarrito(producto) {
    const numero = document.querySelector('.numero');
    const cantidad = parseInt(numero.innerHTML) || 1;

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let productoExistente = carrito.find(item => item.id === producto.id);

    if (productoExistente) {
        productoExistente.cantidad += cantidad;
        productoExistente.price = producto.price * productoExistente.cantidad;
    } else {
        producto.cantidad = cantidad;
        producto.price = producto.price * cantidad;
        carrito.push(producto);
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContadorCarrito();
}

function actualizarContadorCarrito() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    // Filtra cualquier producto que tenga cantidad 0 o menor por error
    let totalProductos = carrito.reduce((total, item) => {
        return total + (item.cantidad > 0 ? item.cantidad : 0);
    }, 0);

    const numeroCarrito = document.querySelector('.numero-carrito');
    if (numeroCarrito) {
        numeroCarrito.textContent = totalProductos;
        numeroCarrito.style.display = totalProductos > 0 ? "flex" : "none";
    }
}

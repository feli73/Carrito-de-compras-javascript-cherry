document.addEventListener("DOMContentLoaded", () => {
  const checkoutId = document.getElementById("checkoutId");
  



  if (!checkoutId) {
    console.error("El elemento #checkoutId no se encuentra en el HTML");
    return;
  }

  cartList();

  function cartList() {
    checkoutId.innerHTML = "";

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    if (carrito.length === 0) {
      const mensaje = document.createElement("li");
      mensaje.innerText = "No hay productos en el carrito";
      mensaje.classList.add("cartlist-lista");
      checkoutId.appendChild(mensaje);
      return;
    }

    carrito.forEach((producto, index) => {
      const li = document.createElement("li");
      li.classList.add("cartlist-lista");
    li.innerHTML = `
  <div class="cartlist-item">
    <span><strong>Product:</strong> ${producto.title}</span> |
    <span><strong>Price:</strong> $${producto.price}</span> |
    <span><strong>Quantity:</strong></span>
    <div class="cantidad-control" data-index="${index}">
      <button class="btn btn-sm btn-outline-secondary restar" data-index="${index}">−</button>
      <span class="cantidad">${producto.cantidad}</span>
      <button class="btn btn-sm btn-outline-secondary sumar" data-index="${index}">+</button>
    </div>
    <button class="btn btn-danger eliminar ms-2" data-index="${index}">x</button>
  </div>
  <hr>
`;




      checkoutId.appendChild(li);
    });

    let total = carrito.reduce((sum, el) => sum + el.price, 0);

    const liTotal = document.createElement("li");
    liTotal.classList.add("cartlist-lista");
    liTotal.innerHTML = `<strong>Total price:</strong> $${total}`;
    checkoutId.appendChild(liTotal);

    // Botón de checkout
    const contenedor = document.createElement("div");
    contenedor.classList.add("cartlist-boton");

    const boton = document.createElement("button");
    boton.id = "botonFinalizar";
    boton.textContent = "Go to checkout";
    boton.classList.add("btn", "btn-primary");

    boton.addEventListener("click", () => {
      window.location.href = "checkout.html";
    });

    contenedor.appendChild(boton);
    checkoutId.appendChild(contenedor);

    // Botones de eliminar
    document.querySelectorAll(".eliminar").forEach((button) => {
      button.addEventListener("click", (event) => {
        const index = event.target.getAttribute("data-index");
        eliminarProducto(index);
      });
    });




      /* Sumar */

    document.querySelectorAll(".sumar").forEach((button) => {
  button.addEventListener("click", (event) => {
    const index = event.target.getAttribute("data-index");
    actualizarCantidad(index, 1);
  });
});



 
    /* Restar */

document.querySelectorAll(".restar").forEach((button) => {
  button.addEventListener("click", (event) => {
    const index = event.target.getAttribute("data-index");
    actualizarCantidad(index, -1);
  });
});





  }

  function eliminarProducto(index) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.splice(index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));

    cartList(); // Re-renderiza todo, incluyendo el botón
  }



   


function actualizarCantidad(index, cambio) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito[index].cantidad += cambio;

  if (carrito[index].cantidad < 1) {
    carrito.splice(index, 1); // eliminá si queda en 0
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));
  cartList(); // vuelve a renderizar la lista
}


  // Globito del carrito
  const badge = document.querySelector(".numero-carrito");
  if (badge) {
    const valor = parseInt(badge.textContent.trim());
    if (isNaN(valor) || valor <= 0) {
      badge.style.display = "none";
    } else {
      badge.style.display = "flex";
    }
  }

  // Footer dinámico
  const footer = document.getElementById("footer-year");
  if (footer) {
    footer.textContent = `Derechos reservados © ${new Date().getFullYear()} | Desarrollado por flepsi`;
  }
});

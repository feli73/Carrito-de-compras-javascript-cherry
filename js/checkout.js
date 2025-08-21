

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById('formulario');
  const checkoutId = document.getElementById("checkoutId");
  const badge = document.querySelector(".numero-carrito");

  formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name');
    const mail = document.getElementById('mail');
    const cell = document.getElementById('cell');

    const nameValor = name.value.trim();
    const mailValor = mail.value.trim();
    const cellValor = cell.value.trim();

    if (!nameValor || !mailValor || !cellValor) {
      Swal.fire({
        title: 'Oops...',
        text: 'Por favor completá todos los campos obligatorios.',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
      return;
    }

    Swal.fire({
      title: '✅ ¡Formulario enviado!',
      text: `Gracias, ${nameValor}.`,
      icon: 'success',
      confirmButtonText: 'OK'
    }).then(() => {

      formulario.reset();

      localStorage.removeItem("carrito");

      if (checkoutId) {
        checkoutId.innerHTML = "<li class='cartlist-lista'>No hay productos en el carrito</li>";
      }

      // Ocultar globito del carrito
      if (badge) {
        badge.textContent = "0";
        badge.style.display = "none";
      }
    });
  });
});

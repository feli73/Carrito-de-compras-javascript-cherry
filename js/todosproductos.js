


  document.addEventListener("DOMContentLoaded", () => {

   const footer = document.getElementById("footer-year");
    if (footer) {
      footer.textContent = `Derechos reservados © ${new Date().getFullYear()} | Desarrollado por flepsi`;
    }


    fetch("https://dummyjson.com/products")
    .then(res => res.json())
    .then(data => {

      const contenedor = document.getElementById('productos');

   const row = document.createElement('div');
   row.className = 'row';


    const categoriasPermitidas = ["furniture", "fragrances", "beauty"];

    const filtrados = data.products.filter(producto =>
      categoriasPermitidas.includes(producto.category)
    );


      filtrados.forEach(producto => {
       
        
     const item = document.createElement('div');
     item.className = 'col-md-4'
    
     item.innerHTML= `
   
              
             <div class="card " style="width: 18rem;" >
           <img class="card-img-top" src="${producto.thumbnail}" alt="${producto.title}">
           <div class="card-body">
           <h5 class="card-title">${producto.title}</h5>
           <p>Precio: $${producto.price}</p>
          <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
         <a href="detail.html?id=${producto.id}" class="boton-detail">Detail</a>
          </div>
           </div>
           
          


               
   `;


   row.appendChild(item);

   

      });

      contenedor.appendChild(row);

    })
    .catch(error => console.error('Error', error));
    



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
});
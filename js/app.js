const contenedor = document.getElementById("productos");
const numeroWhatsapp = "593989888781"; //Numero de Angelo

function mostrarProductos(lista) {
  contenedor.innerHTML = "";
  lista.forEach((producto) => {
    const mensaje = encodeURIComponent(
      `Hola, me interesa el producto:

Código: ${producto.codigo}
Nombre: ${producto.nombre}
Precio: $${producto.precio}`,
    );

    contenedor.innerHTML += `
        <div class="producto">
        <a href="producto.html?codigo=${producto.codigo}">
            <img src="${producto.imagen}" alt="${producto.nombre}">
          </a>
            <h3>${producto.nombre}</h3>
            <p class="codigo">Código: ${producto.codigo}</p>
            <p class="precio">$${producto.precio}</p>

            <a
    href="https://wa.me/${numeroWhatsapp}?text=${mensaje}"
    target="_blank"
    class="btn-whatsapp"
>
    <i class="fa-brands fa-whatsapp"></i>
    Comprar
</a>
        </div>
    `;
  });
}
mostrarProductos(productos);

const slider = document.getElementById("precioRange");
const precioValor = document.getElementById("precioValor");

const precioMaximo = Math.max(...productos.map(p => p.precio));

slider.max = precioMaximo;
slider.value = precioMaximo;
precioValor.textContent = precioMaximo;



slider.addEventListener("input", () => {

    const precioMax = Number(slider.value);

    precioValor.textContent = precioMax;

    const productosFiltrados = productos.filter(producto =>
        producto.precio <= precioMax
    );

    mostrarProductos(productosFiltrados);

});
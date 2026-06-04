const params = new URLSearchParams(window.location.search);

const codigo = params.get("codigo");

const producto = productos.find(
    p => p.codigo === codigo
);

console.log(producto);
console.log(producto.imagenes);

const contenedor = document.getElementById("detalle-producto");


const mensaje = encodeURIComponent(
`Hola, me interesa el producto:

Código: ${producto.codigo}
Nombre: ${producto.nombre}
Precio: $${producto.precio}`
);

contenedor.innerHTML = `
<div class="detalle-contenedor">

    <div class="columna-imagen">

        <img
            id="imagenPrincipal"
            class="imagen-principal"
            src="${producto.imagenes[0]}"
            alt="${producto.nombre}"
        >

        <div class="miniaturas">
            ${producto.imagenes.map((imagen, index) => `
                <img
                    src="${imagen}"
                    class="miniatura ${index === 0 ? 'activa' : ''}"
                    onclick="cambiarImagen('${imagen}', this)"
                >
            `).join("")}
        </div>

    </div>

    <div class="columna-info">

        <h1>${producto.nombre}</h1>

        <h2 class="precio-producto">
            $${producto.precio}
        </h2>

        <p class="descripcion-producto">
            ${producto.descripcion}
        </p>

        <a
            href="https://wa.me/593989888781?text=${mensaje}"
            target="_blank"
            class="btn-whatsapp-detalle"
        >
            Comprar por WhatsApp
        </a>

    </div>

</div>
`;

function cambiarImagen(imagen, elemento) {

    document.getElementById("imagenPrincipal").src = imagen;

    document.querySelectorAll(".miniatura").forEach(img => {
        img.classList.remove("activa");
    });

    elemento.classList.add("activa");
}

window.cambiarImagen = cambiarImagen;
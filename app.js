
const imagenes = [
    "images/slider1.jpg",
    "images/slider2.jpg",
    "images/slider3.jpg",
    "images/slider4.jpg",
    "images/slider5.jpg",
    "images/slider6.jpg"
];

let indice = 0;
const slider = document.getElementById("slider-img");

setInterval(() => {
    slider.style.opacity = 0;

    setTimeout(() => {
        indice = (indice + 1) % imagenes.length;
        slider.src = imagenes[indice];
        slider.style.opacity = 1;
    }, 1000);

}, 4000);


const productos = [
    { codigo: "RAM-001", nombre: "Ramo de Rosas", precio: 25, imagen: "images/RAM/RAM-001.jpg" },
    { codigo: "RAM-002", nombre: "Ramo Tulipanes", precio: 30, imagen: "images/RAM/RAM-002.jpg" },
    { codigo: "RAM-003", nombre: "Ramo Primavera", precio: 28, imagen: "images/RAM/RAM-003.jpg" },
    { codigo: "RAM-004", nombre: "Ramo Amor", precio: 35, imagen: "images/RAM/RAM-004.jpg" },
    { codigo: "RAM-005", nombre: "Ramo Elegancia", precio: 40, imagen: "images/RAM/RAM-005.jpg" },
    { codigo: "RAM-006", nombre: "Ramo Blanco", precio: 22, imagen: "images/RAM/RAM-006.jpg" },
    { codigo: "RAM-007", nombre: "Ramo Rosado", precio: 27, imagen: "images/RAM/RAM-007.jpg" },
    { codigo: "RAM-008", nombre: "Ramo Girasoles", precio: 32, imagen: "images/RAM/RAM-008.jpg" },
    { codigo: "RAM-009", nombre: "Ramo Premium", precio: 45, imagen: "images/RAM/RAM-009.jpg" },
    { codigo: "RAM-010", nombre: "Ramo Aniversario", precio: 38, imagen: "images/RAM/RAM-010.jpg" },
    { codigo: "RAM-011", nombre: "Ramo Delicado", precio: 24, imagen: "images/RAM/RAM-011.jpg" },
    { codigo: "RAM-012", nombre: "Ramo Clásico", precio: 26, imagen: "images/RAM/RAM-012.jpg" },
    { codigo: "RAM-013", nombre: "Ramo Fiesta", precio: 34, imagen: "images/RAM/RAM-013.jpg" },
    { codigo: "RAM-014", nombre: "Ramo Feliz Día", precio: 29, imagen: "images/RAM/RAM-014.jpg" },
    { codigo: "RAM-015", nombre: "Ramo Especial", precio: 36, imagen: "images/RAM/RAM-015.jpg" },
    { codigo: "RAM-016", nombre: "Ramo Encanto", precio: 31, imagen: "images/RAM/RAM-016.jpg" },
    { codigo: "RAM-017", nombre: "Ramo Cariño", precio: 23, imagen: "images/RAM/RAM-017.jpg" },
    { codigo: "RAM-018", nombre: "Ramo Pasión", precio: 42, imagen: "images/RAM/RAM-018.jpg" },
    { codigo: "RAM-019", nombre: "Ramo Exclusivo", precio: 48, imagen: "images/RAM/RAM-019.jpg" },
    { codigo: "RAM-020", nombre: "Ramo Supremo", precio: 55, imagen: "images/RAM/RAM-020.jpg" }
];

const contenedor = document.getElementById("productos");
const numeroWhatsapp = "593983325397";//Numero de Angie

productos.forEach(producto => {

    const mensaje = encodeURIComponent(
        `Hola, me interesa el producto:

Código: ${producto.codigo}
Nombre: ${producto.nombre}
Precio: $${producto.precio}`
    );

    contenedor.innerHTML += `
        <div class="producto">
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>Código: ${producto.codigo}</p>
            <p>$${producto.precio}</p>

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

//buscador
const buscador = document.getElementById("buscar");

function mostrarProductos(lista) {

    contenedor.innerHTML = "";

    lista.forEach(producto => {

        const mensaje = encodeURIComponent(
            `Hola, me interesa el producto:

Código: ${producto.codigo}
Nombre: ${producto.nombre}
Precio: $${producto.precio}`
        );

        contenedor.innerHTML += `
            <div class="producto">
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <h3>${producto.nombre}</h3>
                <p>Código: ${producto.codigo}</p>
                <p>$${producto.precio}</p>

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

buscador.addEventListener("input", () => {

    const texto = buscador.value.toLowerCase();

    const filtrados = productos.filter(producto =>
        producto.codigo.toLowerCase().includes(texto) ||
        producto.nombre.toLowerCase().includes(texto)
    );

    mostrarProductos(filtrados);
});
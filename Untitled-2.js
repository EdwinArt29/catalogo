// Array de productos - Ropa de Gym
const productos = [{
        nombre: 'Camiseta Dry-Fit Hombre',
        descripcion: 'Camiseta transpirable de secado rápido, ideal para entrenamientos intensos.',
        precio: 25.99,
        imagen: 'img1.jpeg'
    },
    {
        nombre: 'Leggins Mujer PowerFlex',
        descripcion: 'Leggins elásticos de alta resistencia, con cintura alta y diseño moderno.',
        precio: 32.50,
        imagen: 'img2.jpeg'
    },
    {
        nombre: 'Short Deportivo Hombre',
        descripcion: 'Short ligero con bolsillos y ajuste perfecto para tus rutinas de gym.',
        precio: 22.00,
        imagen: 'img3.jpeg'
    },
    {
        nombre: 'Top Deportivo Mujer',
        descripcion: 'Top con soporte medio, tela cómoda y transpirable, ideal para yoga o fitness.',
        precio: 27.49,
        imagen: 'img4.jpeg'
    },
    {
        nombre: 'Sudadera Entrenamiento Unisex',
        descripcion: 'Sudadera térmica de algodón con capucha, perfecta para entrenar al aire libre.',
        precio: 39.99,
        imagen: 'img5.jpeg'
    }
];

// Referencia al contenedor principal
const catalogo = document.getElementById('catalogo');

// Función para crear una tarjeta de producto
function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    // Agregar elementos a la tarjeta
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

// Renderizar todo el catálogo
function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

// Cargar catálogo al iniciar
window.onload = renderizarCatalogo;
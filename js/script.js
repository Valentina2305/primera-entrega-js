// Variables y constantes
let comidas = [
    { id: 1, nombre: "Milanesa de soja sin TACC", descripcion: "Milanesa vegana preparada con soja y harina libre de gluten", precio: 2500, disponible: true, tiempo_preparacion: 15 },
    { id: 2, nombre: "Pizza sin gluten", descripcion: "Pizza con masa libre de gluten y ingredientes frescos", precio: 3000, disponible: true, tiempo_preparacion: 20 },
    { id: 3, nombre: "Pastas sin TACC", descripcion: "Fideos de arroz con salsa casera sin gluten", precio: 2800, disponible: true, tiempo_preparacion: 12 },
    { id: 4, nombre: "Ensalada fresca mixta", descripcion: "Mezcla de hojas verdes, tomates cherry y aderezo casero", precio: 1800, disponible: true, tiempo_preparacion: 5 },
    { id: 5, nombre: "Ensalada Caesar sin gluten", descripcion: "Ensalada caesar con croutones sin TACC", precio: 2200, disponible: true, tiempo_preparacion: 8 },
    { id: 6, nombre: "Brownie sin gluten", descripcion: "Delicioso brownie de chocolate libre de TACC", precio: 1500, disponible: true, tiempo_preparacion: 25 },
    { id: 7, nombre: "Torta de zanahoria", descripcion: "Torta casera de zanahoria con frosting de queso crema", precio: 2000, disponible: false, tiempo_preparacion: 30 }
];

let categorias = [
    {
        id: 1,
        nombre: "Platos Principales",
        productos: [
            { id: 1, nombre: "Milanesa de soja sin TACC", descripcion: "Milanesa vegana preparada con soja y harina libre de gluten", precio: 2500, disponible: true, tiempo_preparacion: 15 },
            { id: 2, nombre: "Pizza sin gluten", descripcion: "Pizza con masa libre de gluten y ingredientes frescos", precio: 3000, disponible: true, tiempo_preparacion: 20 },
            { id: 3, nombre: "Pastas sin TACC", descripcion: "Fideos de arroz con salsa casera sin gluten", precio: 2800, disponible: true, tiempo_preparacion: 12 }
        ]
    },
    {
        id: 2,
        nombre: "Ensaladas",
        productos: [
            { id: 4, nombre: "Ensalada fresca mixta", descripcion: "Mezcla de hojas verdes, tomates cherry y aderezo casero", precio: 1800, disponible: true, tiempo_preparacion: 5 },
            { id: 5, nombre: "Ensalada Caesar sin gluten", descripcion: "Ensalada caesar con croutones sin TACC", precio: 2200, disponible: true, tiempo_preparacion: 8 }
        ]
    },
    {
        id: 3,
        nombre: "Postres",
        productos: [
            { id: 6, nombre: "Brownie sin gluten", descripcion: "Delicioso brownie de chocolate libre de TACC", precio: 1500, disponible: true, tiempo_preparacion: 25 },
            { id: 7, nombre: "Torta de zanahoria", descripcion: "Torta casera de zanahoria con frosting de queso crema", precio: 2000, disponible: false, tiempo_preparacion: 30 }
        ]
    }
];

let configuracion = {
    descuento_primera_compra: 10,
    minimo_delivery: 3000,
    costo_delivery: 500,
    tiempo_delivery_min: 30,
    tiempo_delivery_max: 45
};

let pedido = [];
let primerCompra = true;

// Función para cargar datos del JSON
async function cargarDatos() {
    try {
        const response = await fetch('data/menu.json');
        const data = await response.json();

        categorias = data.categorias;
        configuracion = data.configuracion;

        // Crear array plano de comidas para compatibilidad
        comidas = [];
        categorias.forEach(categoria => {
            categoria.productos.forEach(producto => {
                comidas.push(producto);
            });
        });

        return true;
    } catch (error) {
        console.error('Error cargando datos desde JSON, usando datos por defecto:', error);
        // Si falla la carga, usar los datos que ya están definidos arriba
        return true;
    }
}

// Función para cargar pedido desde localStorage
function cargarPedido() {
    const pedidoGuardado = localStorage.getItem('pedidoSinGluten');
    const primeraCompraGuardada = localStorage.getItem('primeraCompraSinGluten');

    if (pedidoGuardado) {
        pedido = JSON.parse(pedidoGuardado);
    }

    if (primeraCompraGuardada !== null) {
        primerCompra = JSON.parse(primeraCompraGuardada);
    }
}

// Función para guardar pedido en localStorage
function guardarPedido() {
    localStorage.setItem('pedidoSinGluten', JSON.stringify(pedido));
    localStorage.setItem('primeraCompraSinGluten', JSON.stringify(primerCompra));
}

// Función para mostrar el menú en el DOM
function mostrarMenu() {
    const menuContainer = document.getElementById('menu-container');

    // Mostrar mensaje de carga
    menuContainer.innerHTML = '<p>Cargando menú...</p>';

    console.log('mostrarMenu ejecutado, categorias:', categorias);

    if (!categorias || categorias.length === 0) {
        menuContainer.innerHTML = '<p>No se pudieron cargar los productos del menú</p>';
        console.error('No hay categorías disponibles');
        return;
    }

    menuContainer.innerHTML = '';

    categorias.forEach(categoria => {
        const categoriaDiv = document.createElement('div');
        categoriaDiv.className = 'categoria';
        categoriaDiv.innerHTML = `<h3>${categoria.nombre}</h3>`;

        const productosDiv = document.createElement('div');
        productosDiv.className = 'productos-grid';

        categoria.productos.forEach(producto => {
            const productoDiv = document.createElement('div');
            productoDiv.className = `menu-item ${!producto.disponible ? 'no-disponible' : ''}`;
            productoDiv.innerHTML = `
                <h4>${producto.nombre}</h4>
                <p class="descripcion">${producto.descripcion}</p>
                <p class="precio">$${producto.precio}</p>
                <p class="tiempo">Tiempo: ${producto.tiempo_preparacion} min</p>
                <button onclick="agregarAlPedido(${producto.id})" ${!producto.disponible ? 'disabled' : ''}>
                    ${producto.disponible ? 'Agregar al pedido' : 'No disponible'}
                </button>
            `;
            productosDiv.appendChild(productoDiv);
        });

        categoriaDiv.appendChild(productosDiv);
        menuContainer.appendChild(categoriaDiv);
    });

    console.log('Menú mostrado correctamente');
}

// Función para agregar comida al pedido
function agregarAlPedido(productoId) {
    const producto = comidas.find(c => c.id === productoId);

    if (!producto) {
        mostrarNotificacion('Producto no encontrado', 'error');
        return;
    }

    if (!producto.disponible) {
        mostrarNotificacion('Producto no disponible', 'error');
        return;
    }

    // Buscar si el producto ya está en el pedido
    const itemExistente = pedido.find(item => item.id === productoId);

    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        // Agregar nueva propiedad cantidad al producto
        const nuevoItem = { ...producto, cantidad: 1 };
        pedido.push(nuevoItem);
    }

    guardarPedido();
    actualizarPedido();
    mostrarNotificacion(`${producto.nombre} agregado al pedido`, 'success');
}

// Función para actualizar la visualización del pedido
function actualizarPedido() {
    const pedidoContainer = document.getElementById('pedido-container');
    const totalContainer = document.getElementById('total-container');

    if (pedido.length === 0) {
        pedidoContainer.innerHTML = '<p>No hay productos en el pedido</p>';
        totalContainer.innerHTML = '<strong>Total: $0</strong>';
        return;
    }

    pedidoContainer.innerHTML = '';
    pedido.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'pedido-item';
        itemDiv.innerHTML = `
            <div class="item-info">
                <span class="item-nombre">${item.nombre}</span>
                <span class="item-precio">$${item.precio} c/u</span>
            </div>
            <div class="cantidad-controls">
                <button onclick="disminuirCantidad(${index})" class="btn-cantidad">-</button>
                <span class="cantidad">${item.cantidad}</span>
                <button onclick="aumentarCantidad(${index})" class="btn-cantidad">+</button>
            </div>
            <div class="item-subtotal">$${item.precio * item.cantidad}</div>
            <button onclick="eliminarDelPedido(${index})" class="btn-eliminar">🗑️</button>
        `;
        pedidoContainer.appendChild(itemDiv);
    });

    const totales = calcularTotal();

    let totalHTML = `
        <div class="resumen-pedido">
            <div class="linea-total">Subtotal: $${totales.subtotal}</div>
    `;

    if (totales.descuento > 0) {
        totalHTML += `<div class="linea-descuento">Descuento primera compra (${configuracion.descuento_primera_compra}%): -$${totales.descuento}</div>`;
    }

    if (totales.delivery > 0) {
        totalHTML += `<div class="linea-delivery">Delivery: $${totales.delivery}</div>`;
        totalHTML += `<div class="mensaje-minimo">Pedido mínimo para delivery gratis: $${configuracion.minimo_delivery}</div>`;
    } else {
        totalHTML += `<div class="linea-delivery-gratis">Delivery: GRATIS</div>`;
    }

    totalHTML += `
            <div class="linea-total-final"><strong>Total: $${totales.total}</strong></div>
        </div>
    `;

    totalContainer.innerHTML = totalHTML;
}

// Función para eliminar item del pedido
function eliminarDelPedido(index) {
    if (index >= 0 && index < pedido.length) {
        const itemEliminado = pedido[index];
        pedido.splice(index, 1);
        guardarPedido();
        actualizarPedido();
        mostrarNotificacion(`${itemEliminado.nombre} eliminado del pedido`, 'info');
    }
}

// Función para calcular el total
function calcularTotal() {
    const subtotal = pedido.reduce((total, item) => total + (item.precio * item.cantidad), 0);
    let descuento = 0;

    if (primerCompra && configuracion.descuento_primera_compra) {
        descuento = (subtotal * configuracion.descuento_primera_compra) / 100;
    }

    const delivery = subtotal >= configuracion.minimo_delivery ? 0 : configuracion.costo_delivery;

    return {
        subtotal: subtotal,
        descuento: descuento,
        delivery: delivery,
        total: subtotal - descuento + delivery
    };
}

// Función para limpiar pedido
function limpiarPedido() {
    if (pedido.length === 0) {
        mostrarNotificacion('No hay productos en el pedido para limpiar', 'info');
        return;
    }

    Swal.fire({
        title: '¿Limpiar pedido?',
        text: 'Se eliminarán todos los productos del pedido',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, limpiar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            pedido = [];
            localStorage.removeItem('pedidoSinGluten');
            actualizarPedido();
            mostrarNotificacion('Pedido limpiado correctamente', 'success');
        }
    });
}

// Función para finalizar compra
function finalizarCompra() {
    if (pedido.length === 0) {
        mostrarNotificacion('No hay productos en el pedido', 'error');
        return;
    }

    const totales = calcularTotal();
    const tiempoEstimado = calcularTiempoEntrega();

    Swal.fire({
        title: '¿Confirmar compra?',
        html: `
            <div class="resumen-compra">
                <p><strong>Total a pagar: $${totales.total}</strong></p>
                <p>Tiempo estimado de entrega: ${tiempoEstimado} minutos</p>
                ${totales.descuento > 0 ? `<p>Descuento aplicado: $${totales.descuento}</p>` : ''}
            </div>
        `,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Confirmar compra',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            mostrarNotificacion(`¡Compra realizada exitosamente! Total: $${totales.total}`, 'success');

            if (primerCompra) {
                primerCompra = false;
                guardarPedido();
            }

            pedido = [];
            guardarPedido();
            actualizarPedido();
        }
    });
}

// Función para aumentar cantidad
function aumentarCantidad(index) {
    if (index >= 0 && index < pedido.length) {
        pedido[index].cantidad += 1;
        guardarPedido();
        actualizarPedido();
    }
}

// Función para disminuir cantidad
function disminuirCantidad(index) {
    if (index >= 0 && index < pedido.length) {
        if (pedido[index].cantidad > 1) {
            pedido[index].cantidad -= 1;
        } else {
            // Si la cantidad es 1, eliminar el item
            pedido.splice(index, 1);
        }
        guardarPedido();
        actualizarPedido();
    }
}

// Función para calcular tiempo de entrega
function calcularTiempoEntrega() {
    const tiempoPreparacion = pedido.reduce((max, item) => {
        return Math.max(max, item.tiempo_preparacion || 0);
    }, 0);

    const tiempoBase = Math.max(configuracion.tiempo_delivery_min, tiempoPreparacion);
    const tiempoMax = configuracion.tiempo_delivery_max;

    return Math.min(tiempoBase + 10, tiempoMax);
}

// Función para mostrar notificaciones con SweetAlert
function mostrarNotificacion(mensaje, tipo = 'info') {
    let tipoAlert = tipo === 'error' ? 'error' : tipo === 'success' ? 'success' : 'info';

    Swal.fire({
        text: mensaje,
        icon: tipoAlert,
        timer: 3000,
        showConfirmButton: false,
        position: 'top-end',
        toast: true
    });
}

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', async function() {
    await cargarDatos();

    cargarPedido();
    mostrarMenu();
    actualizarPedido();

    // Agregar eventos a los botones
    document.getElementById('limpiar-pedido').addEventListener('click', limpiarPedido);

    // Crear y agregar botón finalizar compra
    const finalizarBtn = document.createElement('button');
    finalizarBtn.id = 'finalizar-compra';
    finalizarBtn.textContent = 'Finalizar Compra';
    finalizarBtn.addEventListener('click', finalizarCompra);

    const botonesContainer = document.querySelector('.botones-pedido');
    botonesContainer.appendChild(finalizarBtn);

    console.log('Aplicación iniciada correctamente');
});
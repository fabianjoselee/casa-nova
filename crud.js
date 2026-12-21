// 1. Cargar los datos guardados en el navegador (o empezar con una lista vacía)
let registros = JSON.parse(localStorage.getItem('casa_nova_datos')) || [];

// Referencias a los elementos del HTML
const formulario = document.getElementById('formulario-crud');
const inputId = document.getElementById('edit-id');
const inputNombre = document.getElementById('nombre');
const inputDetalle = document.getElementById('detalle');
const tabla = document.getElementById('tabla-datos');
const tituloForm = document.getElementById('titulo-form');
const btnGuardar = document.getElementById('btn-guardar');
const btnCancelar = document.getElementById('btn-cancelar');

// 2. Función para guardar en localStorage y refrescar la tabla
function guardarYMostrar() {
    localStorage.setItem('casa_nova_datos', JSON.stringify(registros));
    mostrarTabla();
}

// 3. LISTAR: Dibuja las filas dentro del <tbody>
function mostrarTabla() {
    tabla.innerHTML = ''; // Limpia la tabla antes de volver a dibujarla

    registros.forEach((item, index) => {
        tabla.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nombre}</td>
                <td>${item.detalle}</td>
                <td>
                    <button class="crud-btn-edit" onclick="prepararEdicion(${item.id})">Editar</button>
                    <button class="crud-btn-delete" onclick="eliminar(${item.id})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

// 4. INSERTAR o ACTUALIZAR al enviar el formulario
formulario.addEventListener('submit', function (e) {
    e.preventDefault(); // Evita que la página se recargue

    const id = inputId.value;
    const nombre = inputNombre.value.trim();
    const detalle = inputDetalle.value.trim();

    if (id === '') {
        // INSERTAR nuevo registro (Date.now() genera un ID único automático)
        registros.push({
            id: Date.now(),
            nombre: nombre,
            detalle: detalle
        });
    } else {
        // ACTUALIZAR registro existente
        registros = registros.map(item => {
            if (item.id == id) {
                return { id: item.id, nombre: nombre, detalle: detalle };
            }
            return item;
        });
        cancelarEdicion();
    }

    formulario.reset(); // Limpia las cajas de texto
    guardarYMostrar();
});

// 5. Preparar el formulario para editar
function prepararEdicion(id) {
    const registro = registros.find(item => item.id === id);
    if (!registro) return;

    inputId.value = registro.id;
    inputNombre.value = registro.nombre;
    inputDetalle.value = registro.detalle;

    tituloForm.textContent = 'Editar registro';
    btnGuardar.textContent = 'Guardar cambios';
    btnGuardar.className = 'crud-btn-primary';
    btnCancelar.classList.remove(('hidden'));
}

// Cancelar edición y volver al modo Agregar
function cancelarEdicion() {
    inputId.value = '';
    formulario.reset();
    tituloForm.textContent = 'Agregar nuevo registro';
    btnGuardar.textContent = 'Guardar';
    btnGuardar.className = 'crud-btn-primary';
    btnCancelar.classList.add('hidden');
}

// 6. ELIMINAR registro
function eliminar(id) {
    if (confirm('¿Seguro que deseas eliminar este registro?')) {
        registros = registros.filter(item => item.id !== id);
        guardarYMostrar();
    }
}

// Mostrar los datos apenas carga la página
mostrarTabla();
let menuDatos = [];

/* CARGAR JSON */
fetch("menu.json")
    .then(res => res.json())
    .then(data => {
        menuDatos = data.menu;
        crearMenu();
        llenarDropdown();
        llenarEliminar();
    })
    .catch(error => console.error("Error cargando JSON:", error));

/* CREAR MENU */
function crearMenu() {
    const contenedor = document.getElementById("menu");
    contenedor.innerHTML = "";

    function crearLista(padre) {
        const ul = document.createElement("ul");

        menuDatos
            .filter(item => item.padre === padre)
            .forEach(item => {
                const li = document.createElement("li");

                const a = document.createElement("a");
                a.textContent = item.nombre;
                a.href = "#";

                li.appendChild(a);

                const sub = crearLista(item.id);
                if (sub.childNodes.length > 0) {
                    li.appendChild(sub);
                }

                ul.appendChild(li);
            });

        return ul;
    }

    contenedor.appendChild(crearLista(null));
}

/* LLENAR DROPDOWN PADRE */
function llenarDropdown() {
    const select = document.getElementById("padre");
    select.innerHTML = '<option value="">Menu principal</option>';

    menuDatos
        .filter(item => item.padre === null)
        .forEach(item => {
            const option = document.createElement("option");
            option.value = item.id;
            option.textContent = item.nombre;
            select.appendChild(option);
        });
}

/* LLENAR DROPDOWN ELIMINAR (SIN ID) */
function llenarEliminar() {
    const select = document.getElementById("opcionEliminar");
    select.innerHTML = '<option value="">Seleccione opcion</option>';

    menuDatos.forEach(item => {
        const option = document.createElement("option");
        option.value = item.id;
        option.textContent = item.nombre;
        select.appendChild(option);
    });
}

/* AGREGAR OPCION */
document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const padre = document.getElementById("padre").value;

    const nuevoId = menuDatos.length > 0 
        ? Math.max(...menuDatos.map(item => item.id)) + 1 
        : 1;

    menuDatos.push({
        id: nuevoId,
        nombre: nombre,
        padre: padre ? parseInt(padre) : null
    });

    crearMenu();
    llenarDropdown();
    llenarEliminar();
    this.reset();
});

/* ELIMINAR DESDE FORM */
document.getElementById("formEliminar").addEventListener("submit", function(e) {
    e.preventDefault();

    const id = parseInt(document.getElementById("opcionEliminar").value);

    if (!id) return;

    if (confirm("Seguro que deseas eliminar esta opcion?")) {
        eliminarItem(id);
    }
});

/* ELIMINAR (CON HIJOS) */
function eliminarItem(id) {
    const hijos = menuDatos.filter(item => item.padre === id);
    hijos.forEach(hijo => eliminarItem(hijo.id));

    menuDatos = menuDatos.filter(item => item.id !== id);

    crearMenu();
    llenarDropdown();
    llenarEliminar();
}
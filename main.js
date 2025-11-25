//Funciones para manejar el almacenamiento local

function cargarEstudiantes() {
    return JSON.parse(localStorage.getItem("estudiantes")) || [];
}

function guardarEstudiantes(lista) {
    localStorage.setItem("estudiantes", JSON.stringify(lista));
}



//Cargar las carreras desde mockable.io


async function obtenerCarreras() {

    try {
        const respuesta = await fetch("https://demo0920015.mockable.io/carreras");
        const datos = await respuesta.json();
        cargarCarreras(datos);

    } catch (error) {
        console.log("Error cargando carreras:", error);
    }
}

function cargarCarreras(datos) {

    let select = document.getElementById("carrera");

    for (let i = 0; i < datos.carreras.length; i++) {

        let opcion = document.createElement("option");

        opcion.value = datos.carreras[i].nombre;
        opcion.textContent = datos.carreras[i].nombre;

        select.appendChild(opcion);
    }
}



// Detectar qué página está cargando


document.addEventListener("DOMContentLoaded", () => {

    if (document.getElementById("carrera")) {
        obtenerCarreras();
    }

//Guardar estudiante nuevo

    const form = document.getElementById("form-crear");

    if (form) {

        form.addEventListener("submit", (e) => {

            e.preventDefault();

            let lista = cargarEstudiantes();

            let estudiante = {
                id: lista.length,
                nombres: document.getElementById("nombres").value,
                apellidos: document.getElementById("apellidos").value,
                edad: document.getElementById("edad").value,
                carrera: document.getElementById("carrera").value,
                estrato: document.getElementById("estrato").value
            };

            lista.push(estudiante);

            guardarEstudiantes(lista);

            alert("Estudiante guardado correctamente");

            form.reset();
        });
    }



//Mostrar los estudiantes en la tabla

    const tabla = document.getElementById("tabla-estudiantes");

    if (tabla) {

        let lista = cargarEstudiantes();

        lista.forEach(est => {

            let fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${est.id}</td>
                <td>${est.nombres}</td>
                <td>${est.apellidos}</td>
                <td>${est.edad}</td>
                <td>${est.carrera}</td>
                <td>${est.estrato}</td>
            `;

            tabla.appendChild(fila);
        });

   
        console.table(JSON.parse(JSON.stringify(lista)));
    }

});


//Eliminar estudiante por ID


function eliminarEstudiante() {

    let id = parseInt(document.getElementById("id-eliminar").value);

    let lista = cargarEstudiantes();

    if (id < 0 || id >= lista.length) {
        alert("ID inválido");
        return;
    }

    lista.splice(id, 1);

    lista = lista.map((est, index) => {
        est.id = index;
        return est;
    });

    guardarEstudiantes(lista);

    alert("Estudiante eliminado exitosamente");
}

let libros = JSON.parse(localStorage.getItem("libros")) || [];

let tabla = document.getElementById("tablaLibros");

libros.forEach(libro => {

    tabla.innerHTML += `
        <tr>
            <td>${libro.codigo}</td>
            <td>${libro.nombre}</td>
            <td>${libro.autor}</td>
            <td>${libro.anio}</td>
        </tr>
    `;
});

document.getElementById("btnRegresar")
.addEventListener("click", function () {
    window.location.href = "index.html";
});
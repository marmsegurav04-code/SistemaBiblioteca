document.getElementById("btnGuardar")
.addEventListener("click", function () {

    let codigo = document.getElementById("codigo").value;
    let nombre = document.getElementById("nombre").value;
    let autor = document.getElementById("autor").value;
    let anio = document.getElementById("anio").value;

    let libro = {
        codigo,
        nombre,
        autor,
        anio
    };

    let libros = JSON.parse(localStorage.getItem("libros")) || [];

    libros.push(libro);

    localStorage.setItem("libros", JSON.stringify(libros));

    alert("Libro guardado correctamente");

    document.getElementById("codigo").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("autor").value = "";
    document.getElementById("anio").value = "";
});

document.getElementById("btnRegresar")
.addEventListener("click", function () {
    window.location.href = "index.html";
});
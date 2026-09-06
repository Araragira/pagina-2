let productos = [
    {
        nombre: "Cuaderno",
        categoria: "Librería",
        precio: 8
    },
    {
        nombre: "Colores",
        categoria: "Librería",
        precio: 12
    },
    {
        nombre: "Lapicero",
        categoria: "Librería",
        precio: 3.50
    },
    {
        nombre: "Mochila",
        categoria: "Librería",
        precio: 45
    },
    {
        nombre: "Globos",
        categoria: "Piñatería",
        precio: 10
    },
    {
        nombre: "Piñata",
        categoria: "Piñatería",
        precio: 35
    }
];

function obtenerCarrito() {
    return JSON.parse(localStorage.getItem("carrito")) || [];
}

function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarCarrito(nombre, precio) {
    let carrito = obtenerCarrito();

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    guardarCarrito(carrito);

    alert(nombre + " fue agregado al carrito.");
}

function mostrarCarrito() {
    let carrito = obtenerCarrito();
    let contenedor = document.getElementById("carrito");
    let total = 0;

    if (!contenedor) {
        return;
    }

    if (carrito.length === 0) {
        contenedor.innerHTML = "<p>El carrito está vacío.</p>";
        document.getElementById("total").textContent = "0.00";
        return;
    }

    contenedor.innerHTML = "";

    carrito.forEach(function(producto, indice) {
        total += producto.precio;

        let elemento = document.createElement("div");

        elemento.className = "tarjeta";

        elemento.innerHTML =
            "<h3>" + producto.nombre + "</h3>" +
            "<p>Precio: S/ " + producto.precio.toFixed(2) + "</p>" +
            "<button onclick='eliminarProducto(" + indice + ")'>Eliminar</button>";

        contenedor.appendChild(elemento);
    });

    document.getElementById("total").textContent = total.toFixed(2);
}

function eliminarProducto(indice) {
    let carrito = obtenerCarrito();

    carrito.splice(indice, 1);

    guardarCarrito(carrito);

    mostrarCarrito();
}

function buscarProducto() {
    let texto = document.getElementById("busqueda").value.toLowerCase();
    let categoria = document.getElementById("categoria").value;
    let resultado = document.getElementById("resultado");

    resultado.innerHTML = "";

    let encontrados = productos.filter(function(producto) {
        let coincideNombre =
            producto.nombre.toLowerCase().includes(texto);

        let coincideCategoria =
            categoria === "todos" ||
            producto.categoria === categoria;

        return coincideNombre && coincideCategoria;
    });

    if (encontrados.length === 0) {
        resultado.innerHTML = "<p>No se encontraron productos.</p>";
        return;
    }

    encontrados.forEach(function(producto) {
        let elemento = document.createElement("div");

        elemento.className = "producto";

        elemento.innerHTML =
            "<div class='imagen'>📦</div>" +
            "<h3>" + producto.nombre + "</h3>" +
            "<p>Categoría: " + producto.categoria + "</p>" +
            "<p class='precio'>S/ " + producto.precio.toFixed(2) + "</p>" +
            "<button onclick=\"agregarCarrito('" +
            producto.nombre +
            "', " +
            producto.precio +
            ")\">Agregar al carrito</button>";

        resultado.appendChild(elemento);
    });
}

function realizarPago() {
    let opciones = document.getElementsByName("pago");
    let metodo = "";

    for (let opcion of opciones) {
        if (opcion.checked) {
            metodo = opcion.value;
        }
    }

    if (metodo === "") {
        alert("Seleccione un método de pago.");
        return;
    }

    let carrito = obtenerCarrito();

    if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return;
    }

    alert(
        "Pago realizado correctamente.\n" +
        "Método: " + metodo
    );

    localStorage.removeItem("carrito");
}

function registrarUsuario() {
    let nombre = document.getElementById("registroNombre").value;
    let correo = document.getElementById("registroCorreo").value;
    let clave = document.getElementById("registroClave").value;

    if (nombre === "" || correo === "" || clave === "") {
        alert("Complete todos los campos.");
        return;
    }

    let usuario = {
        nombre: nombre,
        correo: correo,
        clave: clave
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));

    alert("Registro realizado correctamente.");

    window.location.href = "login.html";
}

function iniciarSesion() {
    let correo = document.getElementById("loginCorreo").value;
    let clave = document.getElementById("loginClave").value;

    let usuario = JSON.parse(localStorage.getItem("usuario"));

    if (usuario === null) {
        alert("No existe un usuario registrado.");
        return;
    }

    if (correo === usuario.correo && clave === usuario.clave) {
        alert("Bienvenido, " + usuario.nombre);

        window.location.href = "index.html";
    } else {
        alert("Correo o contraseña incorrectos.");
    }
}

function enviarMensajeContacto() {
    let nombre = document.getElementById("nombreContacto").value;
    let correo = document.getElementById("correoContacto").value;
    let mensaje = document.getElementById("mensajeContacto").value;

    if (nombre === "" || correo === "" || mensaje === "") {
        alert("Complete todos los campos.");
        return;
    }

    alert("Mensaje enviado correctamente.");

    document.getElementById("nombreContacto").value = "";
    document.getElementById("correoContacto").value = "";
    document.getElementById("mensajeContacto").value = "";
}

function abrirChat() {
    document.getElementById("ventanaChat").style.display = "block";
}

function cerrarChat() {
    document.getElementById("ventanaChat").style.display = "none";
}

function enviarMensaje() {
    let input = document.getElementById("mensajeUsuario");
    let mensaje = input.value.trim();

    if (mensaje === "") {
        return;
    }

    let chat = document.getElementById("chatMensajes");

    chat.innerHTML +=
        "<div class='mensaje-usuario'>" +
        mensaje +
        "</div>";

    input.value = "";

    setTimeout(function() {
        chat.innerHTML +=
            "<div class='mensaje-bot'>" +
            "Gracias por tu mensaje. 😊 Pronto podremos ayudarte con esa información." +
            "</div>";

        chat.scrollTop = chat.scrollHeight;
    }, 500);
}

function enviarConEnter(event) {
    if (event.key === "Enter") {
        enviarMensaje();
    }
}
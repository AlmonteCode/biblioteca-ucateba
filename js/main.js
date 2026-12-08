
// Funciones del formulario de contacto

const formulario = document.getElementById("formulario-contacto");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const asunto = document.getElementById("asunto").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        const respuesta = document.getElementById("respuesta-formulario");

        if (nombre.length < 3) {
            respuesta.textContent = "Escribe un nombre válido.";
            return;
        }

        if (asunto.length < 3) {
            respuesta.textContent = "El asunto debe tener al menos 3 caracteres.";
            return;
        }

        if (mensaje.length < 10) {
            respuesta.textContent = "El mensaje debe tener al menos 10 caracteres.";
            return;
        }

        respuesta.textContent =
            "Gracias, " + nombre + ". Tu mensaje ha sido recibido correctamente.";

        formulario.reset();

    });

}

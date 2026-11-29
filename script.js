/* =====================================
   ABIXEL - BRIDE EYES STUDIO
   SISTEMA DE CONVERSACION
===================================== */

// ELEMENTOS DE LA PAGINA

const mensajes = document.getElementById("mensajes");
const entrada = document.getElementById("mensaje");


// =====================================
// MOSTRAR MENSAJES EN PANTALLA
// =====================================

function agregarMensaje(texto, tipo) {

    const elemento = document.createElement("div");

    elemento.className = "mensaje " + tipo;

    elemento.textContent = texto;

    mensajes.appendChild(elemento);

    mensajes.scrollTop = mensajes.scrollHeight;
}


// =====================================
// LIMPIAR Y NORMALIZAR PREGUNTAS
// =====================================

function normalizar(texto) {

    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

}


// =====================================
// RESPUESTAS DE ABIXEL
// =====================================

function responder(pregunta) {

    pregunta = normalizar(pregunta);
/* =====================================
   SISTEMA DE SOLICITUD DE CITAS
===================================== */

let estadoCita = "";

let datosCita = {
    servicio: "",
    precio: "",
    dia: "",
    horario: ""
};
// CANCELAR SOLICITUD

    if (pregunta.includes("cancelar")) {
        estadoCita = "";
        datosCita = {
            servicio: "",
            precio: "",
            dia: "",
            horario: ""
        };

        return "La solicitud de cita ha sido cancelada. ¿En qué más puedo ayudarte?";
    }


    // INICIAR SOLICITUD DE CITA

    if (
        estadoCita === "" &&
        (
            pregunta.includes("cita") ||
            pregunta.includes("agendar") ||
            pregunta.includes("reservar")
        )
    ) {
        estadoCita = "servicio";

        return "¡Claro! Vamos a solicitar tu cita. ¿Qué servicio deseas? Tenemos aplicación de uñas ($250), manicure ($120), pedicure ($150), extensión de pestañas ($350) y lifting de pestañas ($200).";
    }


    // SELECCIONAR SERVICIO

    if (estadoCita === "servicio") {

        if (
            pregunta.includes("aplicacion") ||
            pregunta.includes("unas")
        ) {
            datosCita.servicio = "Aplicación de uñas";
            datosCita.precio = "$250";
        }

        else if (pregunta.includes("manicure")) {
            datosCita.servicio = "Manicure";
            datosCita.precio = "$120";
        }

        else if (pregunta.includes("pedicure")) {
            datosCita.servicio = "Pedicure";
            datosCita.precio = "$150";
        }

        else if (
            pregunta.includes("extension") ||
            pregunta.includes("pestanas")
        ) {
            datosCita.servicio = "Extensión de pestañas";
            datosCita.precio = "$350";
        }

        else if (pregunta.includes("lifting")) {
            datosCita.servicio = "Lifting de pestañas";
            datosCita.precio = "$200";
        }

        else {
            return "No reconocí ese servicio. Puedes elegir aplicación de uñas, manicure, pedicure, extensión de pestañas o lifting de pestañas.";
        }

        estadoCita = "dia";

        return "¡Excelente elección! El servicio de " +
            datosCita.servicio +
            " cuesta " +
            datosCita.precio +
            ". ¿Qué día te gustaría acudir?";
    }


    // SELECCIONAR DIA

    if (estadoCita === "dia") {

        datosCita.dia = pregunta;

        estadoCita = "horario";

        return "Perfecto. ¿En qué horario prefieres acudir? Por ejemplo, por la mañana o por la tarde.";
    }


    // SELECCIONAR HORARIO

    if (estadoCita === "horario") {

        datosCita.horario = pregunta;

        estadoCita = "";

        const resumen =
            "¡Gracias! Esta es tu solicitud de cita:\n\n" +
            "Servicio: " + datosCita.servicio + "\n" +
            "Precio: " + datosCita.precio + "\n" +
            "Día solicitado: " + datosCita.dia + "\n" +
            "Horario preferido: " + datosCita.horario + "\n\n" +
            "Tu solicitud está pendiente de confirmación. " +
            "Contacta a Bride Eyes Studio para verificar disponibilidad. ¡Gracias por elegirnos!";

        return resumen;
    }
    // SALUDOS

    if (
        pregunta.includes("hola") ||
        pregunta.includes("buenos dias") ||
        pregunta.includes("buenas tardes") ||
        pregunta.includes("buenas noches")
    ) {

        return "¡Hola! Bienvenido a Bride Eyes Studio. Soy ABIXEL, tu asistente virtual. ¿En qué puedo ayudarte?";

    }


    // APLICACION DE UÑAS

    if (
        pregunta.includes("aplicacion de unas") ||
        pregunta.includes("unas") ||
        pregunta.includes("uñas")
    ) {

        return "La aplicación de uñas tiene un precio de 250 pesos. ¿Deseas conocer más información o solicitar una cita?";

    }


    // MANICURE

    if (pregunta.includes("manicure")) {

        return "El servicio de manicure tiene un precio de 120 pesos.";

    }


    // PEDICURE

    if (pregunta.includes("pedicure")) {

        return "El servicio de pedicure tiene un precio de 150 pesos.";

    }


    // EXTENSION DE PESTAÑAS

    if (
        pregunta.includes("extension de pestanas") ||
        pregunta.includes("pestanas") ||
        pregunta.includes("pestañas")
    ) {

        return "La extensión de pestañas tiene un precio de 350 pesos.";

    }


    // LIFTING

    if (pregunta.includes("lifting")) {

        return "El lifting de pestañas tiene un precio de 200 pesos.";

    }


    // LISTA DE PRECIOS

    if (
        pregunta.includes("precios") ||
        pregunta.includes("cuanto cuestan los servicios") ||
        pregunta.includes("catalogo") ||
        pregunta.includes("servicios")
    ) {

        return "Estos son nuestros servicios: aplicación de uñas 250 pesos, manicure 120 pesos, pedicure 150 pesos, extensión de pestañas 350 pesos y lifting de pestañas 200 pesos.";

    }


    // UBICACION

    if (
        pregunta.includes("ubicacion") ||
        pregunta.includes("direccion") ||
        pregunta.includes("donde estan")
    ) {

        return "Nos encontramos en Avenida Xochitepec, Santa Cruz Xochitepec, Xochimilco, Ciudad de México.";

    }


    // CITAS

    if (
        pregunta.includes("cita") ||
        pregunta.includes("agendar") ||
        pregunta.includes("detalle")
    ) {

        return "¡Claro! Para solicitar una cita, primero elige el servicio que deseas. Después puedes consultar la disponibilidad de días y horarios mediante nuestros medios de contacto.";

    }


    // INSTAGRAM

    if (pregunta.includes("instagram")) {

        return "Puedes encontrarnos en Instagram buscando Bride Eyes Studio.";

    }


    // AGRADECIMIENTO

    if (
        pregunta.includes("gracias") ||
        pregunta.includes("muchas gracias")
    ) {

        return "¡Con mucho gusto! Gracias por elegir Bride Eyes Studio.";

    }


    // DESPEDIDA

    if (
        pregunta.includes("adios") ||
        pregunta.includes("hasta luego")
    ) {

        return "¡Hasta pronto! Gracias por visitar Bride Eyes Studio.";

    }


    // RESPUESTA GENERAL

    return "Gracias por comunicarte con Bride Eyes Studio. Todavía no tengo esa información. Puedo ayudarte con servicios, precios, ubicación y citas.";

}


// =====================================
// ENVIAR MENSAJES
// =====================================

function enviarMensaje() {

    const pregunta = entrada.value.trim();

    if (pregunta === "") {

        return;

    }

    agregarMensaje(pregunta, "usuario");

    const respuesta = responder(pregunta);

    agregarMensaje(respuesta, "bot");

    hablar(respuesta);

    entrada.value = "";

    entrada.focus();

}


// =====================================
// VOZ DE ABIXEL
// =====================================

function hablar(texto) {

    if (!("speechSynthesis" in window)) {

        return;

    }

    window.speechSynthesis.cancel();

    const voz = new SpeechSynthesisUtterance(texto);

    voz.lang = "es-MX";

    voz.rate = 0.95;

    voz.pitch = 1;

    window.speechSynthesis.speak(voz);

}


// =====================================
// RECONOCIMIENTO DE VOZ
// =====================================

function escuchar() {

    const Reconocimiento =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!Reconocimiento) {

        alert("Tu navegador no admite reconocimiento de voz. Puedes escribir tu pregunta.");

        return;

    }

    const reconocimiento = new Reconocimiento();

    reconocimiento.lang = "es-MX";

    reconocimiento.continuous = false;

    reconocimiento.interimResults = false;

    reconocimiento.onstart = function() {

        agregarMensaje("Te estoy escuchando...", "bot");

    };

    reconocimiento.onresult = function(evento) {

        const texto =
            evento.results[0][0].transcript;

        entrada.value = texto;

        enviarMensaje();

    };

    reconocimiento.onerror = function(evento) {

        agregarMensaje(
            "No pude reconocer tu voz. Puedes intentarlo nuevamente o escribir tu pregunta.",
            "bot"
        );

    };

    reconocimiento.start();

}


// =====================================
// ENVIAR MENSAJES CON ENTER
// =====================================

entrada.addEventListener("keydown", function(evento) {

    if (evento.key === "Enter") {

        enviarMensaje();

    }

});


// =====================================
// MENSAJE DE BIENVENIDA POR VOZ
// =====================================

// ABIXEL hablará cuando el cliente
// envíe su primer mensaje.
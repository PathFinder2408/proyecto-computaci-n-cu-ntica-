// =============================================
//  app.js — CuánticaWeb
//  Combina:
//    1. Botón "Ir arriba" (vanilla JS)
//    2. Validación del formulario (jQuery Validate)
// =============================================

// ── 1. Botón "Ir arriba" ─────────────────────
const botonVolverArriba = document.getElementById("btnArriba");

botonVolverArriba.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ── 2. Formulario con jQuery Validate ─────────
// (El profe usa este patrón con $.validate)
$(function () {
  $("#formulario-contacto").validate({

    // Reglas de validación
    rules: {
      nombre: {
        required: true,
        minlength: 2
      },
      email: {
        required: true,
        email: true
      },
      asunto: {
        required: true
      },
      mensaje: {
        required: true,
        minlength: 10
      }
    },

    // Mensajes de error personalizados
    messages: {
      nombre: {
        required: "Por favor ingresa tu nombre",
        minlength: "El nombre debe tener al menos 2 caracteres"
      },
      email: {
        required: "Ingresa tu correo electrónico",
        email: "Formato de correo no válido"
      },
      asunto: {
        required: "Selecciona un asunto"
      },
      mensaje: {
        required: "Escribe tu mensaje",
        minlength: "El mensaje debe tener al menos 10 caracteres"
      }
    },

    // Clase CSS para los mensajes de error (definida en style.css)
    errorClass: "form-error-msg",
    validClass: "form-valid-field",

    // Dónde insertar el mensaje de error
    errorPlacement: function (error, element) {
      error.insertAfter(element);
    },

    // Clases cuando el campo es inválido
    highlight: function (element) {
      $(element).addClass("input-error").removeClass("input-ok");
    },

    // Clases cuando el campo es válido
    unhighlight: function (element) {
      $(element).removeClass("input-error").addClass("input-ok");
    },

    // Qué hacer cuando el formulario es válido y se envía
    submitHandler: function (form) {
      const successMsg = document.getElementById("form-success");
      successMsg.style.display = "block";
      successMsg.style.opacity = "0";

      // Fade in del mensaje de éxito
      let op = 0;
      const fadeIn = setInterval(() => {
        op += 0.05;
        successMsg.style.opacity = op;
        if (op >= 1) clearInterval(fadeIn);
      }, 30);

      // Reset del formulario tras 3 segundos
      setTimeout(() => {
        form.reset();
        $(".input-ok").removeClass("input-ok");

        let op2 = 1;
        const fadeOut = setInterval(() => {
          op2 -= 0.05;
          successMsg.style.opacity = op2;
          if (op2 <= 0) {
            clearInterval(fadeOut);
            successMsg.style.display = "none";
          }
        }, 40);
      }, 3000);
    }

  });
});

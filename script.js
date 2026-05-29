let juegoSeleccionado = null;

function seleccionarJuego(elementoTarjeta, nombreJuego) {
    let tarjetas = document.getElementsByClassName("tarjeta-juego");
    for (let i = 0; i < tarjetas.length; i++) {
        tarjetas[i].classList.remove("border-success", "border", "border-3", "bg-light");
    }

    elementoTarjeta.classList.add("border-success", "border", "border-3", "bg-light");

    juegoSeleccionado = nombreJuego;

    document.getElementById("error-juego").innerHTML = "";
}

function validarFormulario() {
    let esValido = true; 

    let nickname = document.getElementById("nickname").value;
    let edad = document.getElementById("edad").value;
    let codigo = document.getElementById("codigo").value;

    let errNickname = document.getElementById("error-nickname");
    let errEdad = document.getElementById("error-edad");
    let errCodigo = document.getElementById("error-codigo");
    let errJuego = document.getElementById("error-juego");

    errNickname.innerHTML = "";
    errEdad.innerHTML = "";
    errCodigo.innerHTML = "";
    errJuego.innerHTML = "";

    let alfanumericoRegEx = /^[a-zA-Z0-9]+$/; 
    if (nickname.length < 3 || !alfanumericoRegEx.test(nickname)) {
        errNickname.innerHTML = "Solo letras y números. Mínimo 3 caracteres.";
        esValido = false;
    }

    if (isNaN(edad) || edad === "" || parseInt(edad) <= 16) {
        errEdad.innerHTML = "Debe ser un número mayor a 16.";
        esValido = false;
    }

    let soloNumerosRegEx = /^\d{4}$/;
    if (codigo.length !== 4 || isNaN(codigo) || !soloNumerosRegEx.test(codigo)) {
        errCodigo.innerHTML = "Debe contener exactamente 4 números.";
        esValido = false;
    }

    if (juegoSeleccionado === null) {
        errJuego.innerHTML = "Debe seleccionar un juego de la grilla.";
        esValido = false;
    }

    if (esValido) {
        document.getElementById("seccion-preparacion").classList.remove("d-none");
        
        document.getElementById("btn-registrar").classList.add("d-none");
    }
}

function iniciarPreparacion() {
    let p1 = prompt("¿Cuántas horas por semana dedicás a jugar?");
    let p2 = prompt("¿Preferís jugar solo o en equipo?");
    let p3 = prompt("¿Qué rol ocupás en tu equipo? (Atacante, Defensa, Soporte, etc.)");

    let respuesta1 = (p1 === null || p1.trim() === "") ? "No respondió esta pregunta" : p1;
    let respuesta2 = (p2 === null || p2.trim() === "") ? "No respondió esta pregunta" : p2;
    let respuesta3 = (p3 === null || p3.trim() === "") ? "No respondió esta pregunta" : p3;

    let contenedorResultados = document.getElementById("resultados-preparacion");
    
    contenedorResultados.innerHTML = `
        <div class="alert alert-info">
            <h4 class="alert-heading h5 mb-3">Resumen de Preparación</h4>
            <ul class="list-unstyled mb-0">
                <li class="mb-2"><strong>Horas de juego por semana:</strong> ${respuesta1}</li>
                <li class="mb-2"><strong>Modalidad preferida:</strong> ${respuesta2}</li>
                <li><strong>Rol en el equipo:</strong> ${respuesta3}</li>
            </ul>
        </div>
    `;
}
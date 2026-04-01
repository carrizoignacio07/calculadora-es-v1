// Agrega a la pantalla el valor del boton de la calculadora presionado
function agregar (num) {
    document.getElementById("pantalla").value += num;
}

function borrar () {
    document.getElementById("pantalla").value = "";
}

function calcular () {
    const valorPantalla = document.getElementById("pantalla").value;
    const resultado = eval(valorPantalla);
    document.getElementById("pantalla").value = resultado;
}
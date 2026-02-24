/* OPERADOR MODULO */

let num1 = 20;

if (num1 % 20 === 0 ) {
    console.log( num1 + "es par")
} else {
    console.log("es impar");
}


let userInput = document.getElementById("numberInput");
let button = document.getElementById("generateBtn");
let resultContainer = document.getElementById("result");
let button2 = document.getElementById("userPassword");

button.onclick = compararNumero;
button2.onclick = userPassword;

function compararNumero() {
    let number = userInput.value;
    if (number % 2 === 0) {
        resultContainer.textContent = number + "es par";
    } else {
        resultContainer.textContent = number + "es impar";
    }
}



function userPassword() {
    let contrasena = userInput.value;
    if (contrasena === "123") {
        resultContainer.textContent = "Bienvenido";
    } else {
        resultContainer.textContent = "Contraseña incorrecta, intentalo de nuevo";
    }
}

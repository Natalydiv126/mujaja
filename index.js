/* Practica 1 */

let button = document.getElementById("generateBtn");
let container = document.getElementById("numbers");

button.onclick = generateNumbers;

function generateNumbers() {
      container.textContent = "";
    for (let i = 1; i <= 10; i++ ){
        let div = document.createElement("div");
        div.textContent = i;
        container.appendChild(div);
    }
}


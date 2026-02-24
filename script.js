let button = document.getElementById("generateBtn");
let container = document.getElementById("numbers");

button.onclick = countdonw;

function countdonw() {
    let count = 10;
    while (count > 0) {
        let div = document.createElement("div");
        div.textContent = count;
        container.appendChild (div);
        count --;
    }
}
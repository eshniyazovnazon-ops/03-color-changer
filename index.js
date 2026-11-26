const body = document.getElementById("body");
const colorName = document.getElementById("colorName");

document.getElementById("changeBtn").onclick = function () {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    const color = `rgb(${r}, ${g}, ${b})`;

    body.style.background = color;
    colorName.textContent = color;
};
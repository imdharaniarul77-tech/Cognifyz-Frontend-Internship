const button = document.getElementById("colorButton");
const message = document.getElementById("message");
const colors = [
    "#e629d3",
    "#80fa61",
    "#56e0f0",
    "#e4f895",
    "#f97e68",
    "#cffafe"
];
let currentColor = 0;
button.addEventListener("click", function () {
    currentColor++;
    if (currentColor >= colors.length) {
        currentColor = 0;
    }
    document.body.style.background = colors[currentColor];
    message.textContent = "Background color changed successfully! 🎉";

});
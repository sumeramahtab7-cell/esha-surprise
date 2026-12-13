const button = document.getElementById("openGift");
const message = document.getElementById("message");
const letter = document.getElementById("letter");
const welcome = document.querySelector(".welcome");

button.addEventListener("click", function () {

    button.disabled = true;

    flowerRain();

    setTimeout(() => {

        welcome.classList.add("letter-mode");
        letter.classList.remove("hidden");

    }, 3500);

});

function flowerRain() {

    const flowers = ["🌸", "🌹", "🌺", "🌼", "🤍", "✨"];

    for (let i = 0; i < 100; i++) {

        const flower = document.createElement("span");

        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.className = "falling-flower";
        flower.style.left = Math.random() * 100 + "vw";
        flower.style.animationDuration = (4 + Math.random() * 5) + "s";
        flower.style.animationDelay = Math.random() * 2 + "s";
        flower.style.fontSize = (20 + Math.random() * 22) + "px";

        document.body.appendChild(flower);

        setTimeout(() => flower.remove(), 11000);
    }
}

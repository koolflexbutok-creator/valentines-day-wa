const noButton = document.getElementById("no-button");
const yesButton = document.getElementById("yes-button");
const container = document.getElementById("container");

let yesScale = 1; // controls how big the Yes button gets

function selectOption(option) {
    if (option === "yes") {
        alert("Yay! 💖 Happy Valentine’s Day!");
    }
}

// Move NO button randomly when hovered or clicked
noButton.addEventListener("mouseover", moveNoButton);
noButton.addEventListener("click", moveNoButton);

function moveNoButton() {
    const containerRect = container.getBoundingClientRect();
    const buttonRect = noButton.getBoundingClientRect();

    const maxX = containerRect.width - buttonRect.width;
    const maxY = containerRect.height - buttonRect.height;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noButton.style.position = "absolute";
    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";

    // Expand YES button
    yesScale += 0.2;
    yesButton.style.transform = `scale(${yesScale})`;
}

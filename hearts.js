const container = document.getElementById("hearts-container");

function criarCoracao() {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "🖤";

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    const duracao = 3 + Math.random() * 4;
    heart.style.animationDuration = duracao + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duracao * 1000);
}

setInterval(criarCoracao, 10);
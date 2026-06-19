const btnRandom = document.querySelector("#random-btn");

const btn = document.getElementById("random-btn");
const pergunta = document.getElementById("pergunta");

const frases = [
    "Tem certeza?",
    "Pensa bem...",
    "Por favor!!"
];

let indice = 0;

btn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - btn.offsetWidth);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight);

    btn.style.position = "fixed";
    btn.style.left = x + "px";
    btn.style.top = y + "px";

    if (indice < frases.length) {
        pergunta.textContent = frases[indice];
        indice++;
    }
});

function moveraleatoriamente(btn) {
    btn.style.position = 'fixed';

    const margem = 20;

    const x = margem + Math.random() * (window.innerWidth - btn.offsetWidth - margem * 2);
    const y = margem + Math.random() * (window.innerHeight - btn.offsetHeight - margem * 2);

    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
}

function fugir(e) {
        if (indice < frases.length - 1) {
        indice++;
       e.target.textContent = frases[indice];;
        }

 moveraleatoriamente (e.target);
    }


    btnRandom.addEventListener('mouseenter', fugir);

    btnRandom.addEventListener('touchstart', function (e) {
        e.preventDefault(); // impede o clique no celular
        fugir(e);

} );

function irParaPagina(url) {
    document.body.classList.add("fade-out");

    setTimeout(() => {
        window.location.href = url;
    }, 500);
}

const campoData = document.getElementById("dataEscolhida");
const campoHora = document.getElementById("hora");

campoData.addEventListener("change", () => {
    document.getElementById("textoData").style.display = "none";
});

campoHora.addEventListener("change", () => {
    document.getElementById("textoHora").style.display = "none";
});

let escolhas = [];


function escolher(opcao, botao){

    escolhas = [opcao];


    document.querySelectorAll(".escolhas button")
    .forEach(btn => {
        btn.classList.remove("selecionado");
    });


    botao.classList.add("selecionado");


    // muda o botão quando escolher
    document.getElementById("botaoComida").innerHTML = "Bora!";

}

function mostrarTela(id) {

    document.getElementById('inicio').style.display = 'none';
    document.getElementById('nao').style.display = 'none';
    document.getElementById('sim').style.display = 'none';
    document.getElementById('data').style.display = 'none';
    document.getElementById('afim').style.display = 'none';
    document.getElementById('cinema').style.display = 'none';
    document.getElementById('final').style.display = 'none';


    document.getElementById(id).style.display = 'flex';


    if(id === "final") {

        const data = document.getElementById("dataEscolhida").value;
        const hora = document.getElementById("hora").value;


        document.getElementById("resultadoComida").innerHTML =

        `📅 Data: ${data.split('-').reverse().join('/')}
        <br>
        ⏰ Horário: ${hora}
        <br><br>
        🍽️ Comida:
        <br>
        ${
            escolhas.length > 0
            ? escolhas.join("<br>")
            : "Você deixou eu escolher 😭🖤"
        }
        <br><br>
        🎬 Cinema:
        <br>
        ${cinemaEscolhido || "Não decidido 🖤"}`;
            }

            if (window.TenorEmbed) {
                window.TenorEmbed.reload();
            }

}

function validarData(){

    const data = document.getElementById("dataEscolhida").value;
    const hora = document.getElementById("hora").value;

    if(!data || !hora){

        alert("Ei escolhe o dia e a hora do nosso encontro antes!😭");
        return;

    }


    document.getElementById("resultado").innerHTML =
    `Perfeito! 🖤<br>
    Nos vemos em ${data.split('-').reverse().join('/')} às ${hora}`;


    mostrarTela('afim');

}

let cinemaEscolhido = "";


function escolherCinema(opcao){

    cinemaEscolhido = opcao;

    mostrarTela('final');

}

function irCinema(){

    if(escolhas.length === 0){

        alert("Escolhe uma comida primeiro 🖤");
        return;

    }

    mostrarTela('cinema');

}

function enviarWhats(){

    const data = document.getElementById("dataEscolhida").value;
    const hora = document.getElementById("hora").value;


    const mensagem = 
    `Nosso encontro

    Data: ${data.split('-').reverse().join('/')}
    Horario: ${hora}

    Comida:
    ${escolhas.join("\n")}

    Cinema:
    ${cinemaEscolhido}`;


    const numero = "15996941561";


    const link = 
    `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;


    window.open(link, "_blank");

}
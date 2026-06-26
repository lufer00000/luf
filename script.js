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

    // limpa o campo personalizado
    document.getElementById("outraComida").value = "";

    document.getElementById("botaoComida").innerHTML =
    "Bora!";

    salvarDados();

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

    localStorage.setItem("telaAtual", id);


    if(id === "final") {

        soltarConfetes();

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

    salvarDados();

}

let cinemaEscolhido = "";


function escolherCinema(opcao){

    cinemaEscolhido = opcao;

    mostrarTela('final');

    salvarDados();

}

function irCinema(){

    if(escolhas.length === 0){

        alert("Escolhe uma comida antes");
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

    const numero = "5515996941561";

    const texto = encodeURIComponent(mensagem);

    // tenta abrir o app
    window.location.href =
        `whatsapp://send?phone=${numero}&text=${texto}`;

    // se não abrir, vai para o WhatsApp Web
    setTimeout(() => {
        window.location.href =
            `https://wa.me/${numero}?text=${texto}`;
    }, 1500);

}

function escolherOutraComida(){

    const outro = document.getElementById("outraComida");
    const valor = outro.value.trim();

    if(valor !== ""){

        escolhas = [valor];

        document.querySelectorAll(".escolhas button")
            .forEach(btn => btn.classList.remove("selecionado"));

        document.getElementById("botaoComida").innerHTML = "Bora!";

    } else {

        escolhas = [];
        document.getElementById("botaoComida").innerHTML =
            "Escolhe primeiro ☝️";
    }

    salvarDados();
}

function soltarConfetes() {

    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {

        confetti({
            particleCount: 4,
            angle: 60,
            spread: 70,
            origin: { x: 0 }
        });

        confetti({
            particleCount: 4,
            angle: 120,
            spread: 70,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }

    })();
}

function salvarDados(){
    localStorage.setItem("data", document.getElementById("dataEscolhida")?.value || "");
    localStorage.setItem("hora", document.getElementById("hora")?.value || "");
    localStorage.setItem("comida", JSON.stringify(escolhas || []));
    localStorage.setItem("cinema", cinemaEscolhido || "");
}

window.addEventListener("load", () => {

    const data = localStorage.getItem("data");
    const hora = localStorage.getItem("hora");
    const comida = localStorage.getItem("comida");
    const cinema = localStorage.getItem("cinema");
    const tela = localStorage.getItem("telaAtual");

    if (data) document.getElementById("dataEscolhida").value = data;
    if (hora) document.getElementById("hora").value = hora;
    if (comida) {
    escolhas = JSON.parse(comida);

    const botoes = document.querySelectorAll(".escolhas button");

    botoes.forEach(btn => {
        if (escolhas.includes(btn.textContent.trim())) {
            btn.classList.add("selecionado");
        }
    });
}
    if (cinema) cinemaEscolhido = cinema;

});

function resetarDados(){

    // limpa localStorage
    localStorage.clear();

    // limpa variáveis
    escolhas = [];
    cinemaEscolhido = "";

    // limpa inputs
    const data = document.getElementById("dataEscolhida");
    const hora = document.getElementById("hora");
    const outra = document.getElementById("outraComida");

    if (data) data.value = "";
    if (hora) hora.value = "";
    if (outra) outra.value = "";

    // remove seleção dos botões
    document.querySelectorAll(".escolhas button")
    .forEach(btn => {
        btn.classList.remove("selecionado");
    });

    // reseta textos
    const botao = document.getElementById("botaoComida");
    if (botao) botao.innerHTML = "Escolhe primeiro ☝️";

    const resultado = document.getElementById("resultado");
    if (resultado) resultado.innerHTML = "";

    const resultadoFinal = document.getElementById("resultadoComida");
    if (resultadoFinal) resultadoFinal.innerHTML = "";

    // volta pra primeira tela
    mostrarTela("inicio");
}
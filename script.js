// pega a página inteira (tag <html>) para trocar tema e contraste
const pagina = document.documentElement;
const painel = document.getElementById("painel");

// ===== ACESSIBILIDADE =====
// localStorage guarda as escolhas do usuário no navegador
let tamanhoFonte = Number(localStorage.getItem("fonte")) || 100;
pagina.style.fontSize = tamanhoFonte + "%";

// ao abrir o site, usa o que estava guardado
if (localStorage.getItem("tema") === "escuro") pagina.classList.add("escuro");
if (localStorage.getItem("contraste") === "sim") pagina.classList.add("contraste");

// abre e fecha o painel
document.getElementById("botaoAcessibilidade").onclick = function () {
  painel.hidden = !painel.hidden;
};

// modo claro/escuro: liga ou desliga a classe "escuro"
document.getElementById("botaoTema").onclick = function () {
  pagina.classList.toggle("escuro");
  localStorage.setItem("tema", pagina.classList.contains("escuro") ? "escuro" : "claro");
};

// A+ aumenta a fonte (até 150%)
document.getElementById("botaoMais").onclick = function () {
  if (tamanhoFonte < 150) tamanhoFonte += 10;
  pagina.style.fontSize = tamanhoFonte + "%";
  localStorage.setItem("fonte", tamanhoFonte);
};

// A− diminui a fonte (até 80%)
document.getElementById("botaoMenos").onclick = function () {
  if (tamanhoFonte > 80) tamanhoFonte -= 10;
  pagina.style.fontSize = tamanhoFonte + "%";
  localStorage.setItem("fonte", tamanhoFonte);
};

// alto contraste: liga ou desliga a classe "contraste"
document.getElementById("botaoContraste").onclick = function () {
  pagina.classList.toggle("contraste");
  localStorage.setItem("contraste", pagina.classList.contains("contraste") ? "sim" : "nao");
};

// restaurar padrão: volta tudo ao normal
document.getElementById("botaoReset").onclick = function () {
  tamanhoFonte = 100;
  pagina.style.fontSize = "100%";
  pagina.classList.remove("escuro", "contraste");
  localStorage.clear();
};

// ===== CARROSSEL =====
const slides = document.querySelectorAll(".slide");
let slideAtual = 0;                       // 0 = primeiro slide

function mostrarSlide(numero) {
  // se passar do último, volta ao primeiro (e vice-versa)
  if (numero < 0) numero = slides.length - 1;
  if (numero >= slides.length) numero = 0;
  slideAtual = numero;

  // tira o "ativo" de todos e coloca só no slide atual
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("ativo");
  }
  slides[slideAtual].classList.add("ativo");
  document.getElementById("numeroSlide").textContent = (slideAtual + 1) + " de " + slides.length;
}
document.getElementById("botaoAnterior").onclick = function () { mostrarSlide(slideAtual - 1); };
document.getElementById("botaoProximo").onclick = function () { mostrarSlide(slideAtual + 1); };

// ===== PESQUISA COM ABAS =====
let abaEscolhida = "todos";
const itens = document.querySelectorAll("#lista li");
const abas = document.querySelectorAll(".aba");

function filtrar() {
  const texto = document.getElementById("busca").value.toLowerCase();
  let achados = 0;

  for (let i = 0; i < itens.length; i++) {
    // o item aparece se combina com a aba E com o texto digitado
    const combinaAba = abaEscolhida === "todos" || itens[i].dataset.tipo === abaEscolhida;
    const combinaTexto = itens[i].textContent.toLowerCase().includes(texto);
    itens[i].hidden = !(combinaAba && combinaTexto);
    if (combinaAba && combinaTexto) achados++;
  }
  // mostra "nenhum resultado" só se não achou nada
  document.getElementById("semResultado").hidden = achados > 0;
}

for (let i = 0; i < abas.length; i++) {
  abas[i].onclick = function () {
    abaEscolhida = this.dataset.tipo;
    for (let j = 0; j < abas.length; j++) abas[j].classList.remove("ativa");
    this.classList.add("ativa");                       // marca a aba clicada
    filtrar();
  };
}
document.getElementById("busca").oninput = filtrar;    // filtra a cada letra

// ===== LOGIN (simulado) =====
document.getElementById("botaoEntrar").onclick = function () {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const mensagem = document.getElementById("mensagemLogin");

  if (!email.includes("@")) {
    mensagem.textContent = "Digite um e-mail válido.";
  } else if (senha.length < 6) {
    mensagem.textContent = "A senha precisa de pelo menos 6 caracteres.";
  } else {
    // usa o que vem antes do @ como nome
    mensagem.textContent = "Bem-vindo(a), " + email.split("@")[0] + "! (login simulado)";
  }
};

// ===== CONTATO =====
const caixaMensagem = document.getElementById("mensagem");

// conta as letras enquanto o usuário digita
caixaMensagem.oninput = function () {
  document.getElementById("contadorLetras").textContent = caixaMensagem.value.length + " / 200";
};

document.getElementById("botaoEnviar").onclick = function () {
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("emailContato").value;
  const texto = caixaMensagem.value;
  const mensagem = document.getElementById("mensagemContato");

  if (nome === "" || !email.includes("@") || texto === "") {
    mensagem.textContent = "Preencha todos os campos corretamente.";
  } else {
    mensagem.textContent = "Mensagem enviada (simulação). Obrigado!";
  }
};

// ===== RODAPÉ: ano automático =====
document.getElementById("ano").textContent = new Date().getFullYear();

// ===== BOTÃO VOLTAR AO TOPO =====
const botaoTopo = document.getElementById("botaoTopo");

// aparece só depois de rolar 300 pixels
window.onscroll = function () {
  botaoTopo.hidden = window.scrollY < 300;
};
botaoTopo.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
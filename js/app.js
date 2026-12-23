"use strict";

// ---------- Lógica pura (testável) ----------
const LINHAS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
  [0, 4, 8], [2, 4, 6]             // diagonais
];

// Retorna { vencedor: "X" | "O", linha: [a,b,c] } ou null.
function verificarVencedor(tabuleiro) {
  for (const linha of LINHAS) {
    const [a, b, c] = linha;
    if (tabuleiro[a] && tabuleiro[a] === tabuleiro[b] && tabuleiro[a] === tabuleiro[c]) {
      return { vencedor: tabuleiro[a], linha };
    }
  }
  return null;
}

function casasLivres(tabuleiro) {
  const livres = [];
  tabuleiro.forEach((casa, i) => { if (!casa) livres.push(i); });
  return livres;
}

// Minimax: o computador (O) joga perfeito no modo difícil.
function minimax(tabuleiro, vezDoComputador) {
  const resultado = verificarVencedor(tabuleiro);
  if (resultado) return resultado.vencedor === "O" ? 10 : -10;
  const livres = casasLivres(tabuleiro);
  if (livres.length === 0) return 0;

  let melhor = vezDoComputador ? -Infinity : Infinity;
  for (const i of livres) {
    tabuleiro[i] = vezDoComputador ? "O" : "X";
    const pontos = minimax(tabuleiro, !vezDoComputador);
    tabuleiro[i] = "";
    melhor = vezDoComputador ? Math.max(melhor, pontos) : Math.min(melhor, pontos);
  }
  return melhor;
}

function melhorJogada(tabuleiro) {
  let melhorPontos = -Infinity;
  let jogada = -1;
  for (const i of casasLivres(tabuleiro)) {
    tabuleiro[i] = "O";
    const pontos = minimax(tabuleiro, false);
    tabuleiro[i] = "";
    if (pontos > melhorPontos) { melhorPontos = pontos; jogada = i; }
  }
  return jogada;
}

function jogadaAleatoria(tabuleiro) {
  const livres = casasLivres(tabuleiro);
  return livres[Math.floor(Math.random() * livres.length)];
}

// Exporta para teste em Node sem quebrar no navegador.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { LINHAS, verificarVencedor, casasLivres, melhorJogada, jogadaAleatoria };
}

// ---------- Interface ----------
if (typeof document !== "undefined") {
  const SIMBOLOS = { X: "❌", O: "⭕" };
  const tabuleiroEl = document.getElementById("tabuleiro");
  const statusEl = document.getElementById("status");
  const modoEl = document.getElementById("modo");
  const placar = { X: 0, O: 0, empate: 0 };

  let tabuleiro, vez, fimDeJogo, quemComeca = "X";

  const casas = [];
  for (let i = 0; i < 9; i++) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "casa";
    botao.setAttribute("aria-label", "Casa " + (i + 1));
    botao.addEventListener("click", () => jogar(i));
    tabuleiroEl.appendChild(botao);
    casas.push(botao);
  }

  function atualizarPlacar() {
    document.getElementById("placar-x").textContent = placar.X;
    document.getElementById("placar-o").textContent = placar.O;
    document.getElementById("placar-empate").textContent = placar.empate;
  }

  function desenhar(linhaVencedora) {
    casas.forEach((botao, i) => {
      botao.textContent = tabuleiro[i] ? SIMBOLOS[tabuleiro[i]] : "";
      botao.disabled = fimDeJogo || Boolean(tabuleiro[i]);
      botao.classList.toggle("vencedora", Boolean(linhaVencedora && linhaVencedora.includes(i)));
    });
  }

  function encerrar(resultado) {
    fimDeJogo = true;
    if (resultado) {
      placar[resultado.vencedor]++;
      statusEl.textContent = SIMBOLOS[resultado.vencedor] + " venceu! 🎉";
      desenhar(resultado.linha);
    } else {
      placar.empate++;
      statusEl.textContent = "Deu velha! 🤝 Empate.";
      desenhar(null);
    }
    atualizarPlacar();
  }

  function depoisDaJogada() {
    const resultado = verificarVencedor(tabuleiro);
    if (resultado) return encerrar(resultado);
    if (casasLivres(tabuleiro).length === 0) return encerrar(null);
    vez = vez === "X" ? "O" : "X";
    statusEl.textContent = "Vez do " + SIMBOLOS[vez];
    desenhar(null);
    if (modoEl.value !== "amigo" && vez === "O") {
      statusEl.textContent = "Computador pensando… 🤔";
      casas.forEach((b) => { b.disabled = true; });
      setTimeout(jogadaDoComputador, 450);
    }
  }

  function jogar(i) {
    if (fimDeJogo || tabuleiro[i]) return;
    if (modoEl.value !== "amigo" && vez === "O") return;
    tabuleiro[i] = vez;
    depoisDaJogada();
  }

  function jogadaDoComputador() {
    if (fimDeJogo) return;
    const i = modoEl.value === "dificil" ? melhorJogada(tabuleiro) : jogadaAleatoria(tabuleiro);
    if (i >= 0) tabuleiro[i] = "O";
    depoisDaJogada();
  }

  function novaPartida() {
    tabuleiro = Array(9).fill("");
    fimDeJogo = false;
    vez = quemComeca;
    quemComeca = quemComeca === "X" ? "O" : "X"; // alterna quem começa
    statusEl.textContent = "Vez do " + SIMBOLOS[vez];
    desenhar(null);
    if (modoEl.value !== "amigo" && vez === "O") {
      statusEl.textContent = "Computador pensando… 🤔";
      casas.forEach((b) => { b.disabled = true; });
      setTimeout(jogadaDoComputador, 450);
    }
  }

  document.getElementById("reiniciar").addEventListener("click", novaPartida);
  document.getElementById("zerar").addEventListener("click", () => {
    placar.X = placar.O = placar.empate = 0;
    atualizarPlacar();
  });
  modoEl.addEventListener("change", novaPartida);

  atualizarPlacar();
  novaPartida();
}

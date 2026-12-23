# ⭕ Jogo da Velha ❌

Jogo da velha (tic-tac-toe) criado na disciplina de **Programação Mobile**, do
professor **Rafael Vainisckas Lapreza**, durante o curso **Técnico em
Desenvolvimento de Sistemas**.

O projeto tem duas versões:

- **App Android** (`app/jogo_da_velha.aia`) — o projeto original feito no
  **MIT App Inventor**, para dois jogadores no mesmo aparelho.
- **Versão web jogável** (`index.html`) — recriação em HTML, CSS e JavaScript,
  responsiva, com modo contra o computador.

## 📱 O app original (MIT App Inventor)

Uma única tela com o tabuleiro 3×3 feito de 9 botões em uma tabela. A cada
toque, o botão recebe a imagem do ❌ (`x2.png`) ou da ⭕ (`bolinha.png`),
alternando os jogadores, com um contador de jogadas e legendas indicando de
quem é a vez. O procedimento `ganhador`, iniciado nos blocos, verifica linhas
de vitória do XIS.

## 🌐 A versão web

- Tabuleiro 3×3 responsivo, funciona no celular e no computador
- **Dois jogadores** no mesmo aparelho
- **Contra o computador** em dois níveis:
  - *Fácil* — jogadas aleatórias
  - *Difícil* — algoritmo **minimax**, o computador não perde
- Detecção de vitória e empate, com destaque da linha vencedora
- Placar de vitórias e empates, nova partida e zerar placar
- Quem começa alterna a cada partida

## ▶️ Como jogar a versão web

Baixe o projeto e abra o arquivo `index.html` no navegador. Não precisa de
servidor nem de instalação.

## 📥 Como abrir o app no MIT App Inventor

1. Acesse [ai2.appinventor.mit.edu](https://ai2.appinventor.mit.edu) e entre
   com sua conta.
2. Em **Projects → Import project (.aia) from my computer**, selecione
   `app/jogo_da_velha.aia`.
3. Use **Connect → AI Companion** para testar no celular ou **Build** para
   gerar o APK.

## 🗂️ Estrutura

```
jogo-da-velha/
├── index.html          # versão web
├── css/style.css
├── js/app.js           # lógica do jogo + minimax
└── app/
    └── jogo_da_velha.aia   # projeto original do MIT App Inventor
```

## 🛠️ Tecnologias

MIT App Inventor · HTML · CSS · JavaScript

## 👤 Autor

**Kauã Silva de Souza Levino** — Técnico em Desenvolvimento de Sistemas

- GitHub: [github.com/kauaServ1d](https://github.com/kauaServ1d)
- LinkedIn: [linkedin.com/in/kauã-silva-de-souza-levino-679a1b322](https://www.linkedin.com/in/kauã-silva-de-souza-levino-679a1b322)

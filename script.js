// Restaura o tema assim que a página carrega (evita piscar a tela)
const temaSalvo = localStorage.getItem('tema');
if (temaSalvo) document.documentElement.setAttribute('data-theme', temaSalvo);

// Menu Superior + Botão de Tema
document.addEventListener('DOMContentLoaded', () => {
  const MenuSuperior = `
    <nav>
      <div class="logo">GGM</div>
      <div class="menu-links">
        <a href="#secaoINICIO">Início</a>
        <a href="#secaoSOBRE">Sobre</a>
        <a href="#secaoPROJETOS" class="menu-extra">Projetos</a>
        <a href="#secaoCONTATOS" class="menu-extra">Contato</a>
      </div>
      
      <div class="menu-acoes">
        <button id="btn-inverter-cores" aria-label="Alternar tema">
          <span class="icon sun">☀️</span>
          <span class="icon moon">🌙</span>
        </button>
        <button class="menu-toggle" id="menuToggle" aria-expanded="false" aria-label="Mostrar mais opções do menu">
          <span class="seta">▾</span>
        </button>
      </div>
    </nav>
  `;

  document.getElementById('menu-superior').innerHTML = MenuSuperior;

  // Lógica do botão de tema (agora buscado DEPOIS de ser criado no HTML)
  const botao = document.getElementById('btn-inverter-cores');
  botao.addEventListener('click', () => {
    const atual = document.documentElement.getAttribute('data-theme');
    const novo = atual === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', novo);
    localStorage.setItem('tema', novo);
  });

  // Lógica do menu mobile
  const nav = document.querySelector('#menu-superior nav');
  const toggle = document.getElementById('menuToggle');

  toggle.addEventListener('click', () => {
    const aberto = nav.classList.toggle('menu-aberto');
    toggle.setAttribute('aria-expanded', aberto);
  });

  // Scroll suave
  const links = document.querySelectorAll('.menu-links a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }

      nav.classList.remove('menu-aberto');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
});

// Escreve Apaga
const elemento = document.querySelector(".escreve_apaga");
const palavrasOriginais = [
  "Indie Game Dev",
  "Artista 2D",
  "Desenvolvedor Web",
  "Músico Multi-instrumentista",
  "Pixel Artist",
  "Designer Gráfico"
];


let palavras = [];
let palavraIndex = 0;
let charIndex = 0;
let estaApagando = false;
let velocidade = 100;

function embaralhar(array, ultimaPalavra = null) {
  const copia = [...array];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  // Garante que a primeira palavra do novo ciclo seja diferente da última exibida
  if (ultimaPalavra && copia.length > 1 && copia[0] === ultimaPalavra) {
    const trocaIndex = Math.floor(Math.random() * (copia.length - 1)) + 1;
    [copia[0], copia[trocaIndex]] = [copia[trocaIndex], copia[0]];
  }

  return copia;
}

palavras = embaralhar(palavrasOriginais);

function digitar() {
  const palavraAtual = palavras[palavraIndex];

  if (estaApagando) {
    elemento.textContent = palavraAtual.substring(0, charIndex - 1);
    charIndex--;
    velocidade = 50;
  } else {
    elemento.textContent = palavraAtual.substring(0, charIndex + 1);
    charIndex++;
    velocidade = 100;
  }

  if (!estaApagando && charIndex === palavraAtual.length) {
    estaApagando = true;
    velocidade = 1500;
  } else if (estaApagando && charIndex === 0) {
    estaApagando = false;
    palavraIndex++;

    // Quando termina todas as palavras, gera uma nova ordem aleatória
    if (palavraIndex >= palavras.length) {
      const ultimaExibida = palavras[palavras.length - 1];
      palavras = embaralhar(palavrasOriginais, ultimaExibida);
      palavraIndex = 0;
    }

    velocidade = 500;
  }

  setTimeout(digitar, velocidade);
}

digitar();

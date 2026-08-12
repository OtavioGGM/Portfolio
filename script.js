//Menu Superior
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
      <button class="menu-toggle" id="menuToggle" aria-expanded="false" aria-label="Mostrar mais opções do menu">
        <span class="seta">&#9662;</span>
      </button>
    </nav>
  `;

  document.getElementById('menu-superior').innerHTML = MenuSuperior;

  const nav = document.querySelector('#menu-superior nav');
  const toggle = document.getElementById('menuToggle');

  toggle.addEventListener('click', () => {
    const aberto = nav.classList.toggle('menu-aberto');
    toggle.setAttribute('aria-expanded', aberto);
  });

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

      // fecha o menu expandido depois de clicar num link
      nav.classList.remove('menu-aberto');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
});

// botao qui muda as cor ai que legal :D
const botao = document.getElementById('btn-inverter-cores');

botao.addEventListener('click', () => {
  const atual = document.documentElement.getAttribute('data-theme');
  const novo = atual === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', novo);
  localStorage.setItem('tema', novo);
});

// restaura o tema que o djabo colocou assim q carregar
const temaSalvo = localStorage.getItem('tema');
if (temaSalvo) document.documentElement.setAttribute('data-theme', temaSalvo);


//Escreve Apaga
const elemento = document.querySelector('.escreve_apaga');
const palavras = ["Programador", "Artista 2D" , "Indie Game Dev" , "Designer Gráfico" , "Músico Pianista"];
let palavraIndex = 0;
let charIndex = 0;
let estaApagando = false;
let velocidade = 100;

function digitar() {
    const palavraAtual = palavras[palavraIndex];
    
    if (estaApagando) {
        // Remove uma letra por vez
        elemento.textContent = palavraAtual.substring(0, charIndex - 1);
        charIndex--;
        velocidade = 50; // Velocidade mais rápida para o apagador
    } else {
        // Adiciona uma letra por vez
        elemento.textContent = palavraAtual.substring(0, charIndex + 1);
        charIndex++;
        velocidade = 100; // Velocidade padrão de digitação
    }

    // Se terminou de escrever toda a palavra corrente
    if (!estaApagando && charIndex === palavraAtual.length) {
        estaApagando = true;
        velocidade = 1500; // Tempo parado na palavra inteira antes de apagar
    } 
    // Se terminou de apagar toda a palavra corrente
    else if (estaApagando && charIndex === 0) {
        estaApagando = false;
        palavraIndex = (palavraIndex + 1) % palavras.length; // Alterna para o próximo índice do vetor
        velocidade = 500; // Tempo de espera com a tela limpa antes de escrever a próxima
    }

    setTimeout(digitar, velocidade);
}
// Inicializa a função recursiva de digitação
digitar();

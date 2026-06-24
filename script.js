document.addEventListener('DOMContentLoaded', () => {
  // Elementos do Menu e Tema
  const menuToggle = document.querySelector('#menu-toggle');
  const navMenu = document.querySelector('nav ul');
  const themeToggle = document.querySelector('#theme-toggle');
  const themeIcon = document.querySelector('#theme-toggle i');

  // Elementos do Login
  const loginBtn = document.querySelector('#login-btn');
  const loginModal = document.querySelector('#login-modal');
  const closeModal = document.querySelector('.close-modal');
  const loginForm = document.querySelector('#login-form');

  // Elementos do Dragão
  const dragonBubble = document.querySelector('#dragon-bubble');
  const dragonHelpMenu = document.querySelector('#dragon-help-menu');
  const dragonAvatar = document.querySelector('#dragon-avatar');

  // Alternar o menu no mobile
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
  });

  // Alternar entre Light Mode e Dark Mode
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    } else {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  });

  // Abrir e Fechar Modal de Login
  loginBtn.addEventListener('click', () => {
    loginModal.style.display = 'block';
  });

  closeModal.addEventListener('click', () => {
    loginModal.style.display = 'none';
  });

  window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
      loginModal.style.display = 'none';
    }
  });

  // Interação ao Clicar no Mascote Dragão (NOVO)
  dragonAvatar.addEventListener('click', () => {
    // Alterna a exibição da bolha de texto e do menu de ajuda
    if (dragonBubble.style.display === 'none' || dragonBubble.style.display === '') {
      dragonBubble.style.display = 'block';
      dragonHelpMenu.style.display = 'flex';
      dragonBubble.innerHTML = "Rawr! 🔥 Sou o dragão da Etec! Como posso te ajudar hoje?";
    } else {
      dragonBubble.style.display = 'none';
      dragonHelpMenu.style.display = 'none';
    }
  });

  // Aparece uma mensagem rápida assim que a página carrega
  setTimeout(() => {
    dragonBubble.style.display = 'block';
    setTimeout(() => {
      // Esconde depois de 5 segundos se ninguém interagir
      if(dragonHelpMenu.style.display !== 'flex') {
        dragonBubble.style.display = 'none';
      }
    }, 5000);
  }, 1500);

  // Ação de Login Funcional
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.querySelector('#username').value;
    const role = document.querySelector('#user-role').value;

    // Fecha o modal
    loginModal.style.display = 'none';

    // Muda o botão de login para o nome do usuário
    loginBtn.innerHTML = `<i class="fas fa-user-check"></i> Olá, ${name}`;

    // Dragão reage ao Login
    dragonBubble.style.display = 'block';
    dragonHelpMenu.style.display = 'flex';
    
    if (role === 'Estudante') {
      dragonBubble.innerHTML = `Bem-vindo, Dragão Estudante <b>${name}</b>! Preparado para explorar as produções de hoje? 🐉✨`;
    } else if (role === 'Professor') {
      dragonBubble.innerHTML = `É uma honra tê-lo aqui, mestre <b>${name}</b>! Obrigado por guiar nossos desenvolvedores. 🎓🐉`;
    } else {
      dragonBubble.innerHTML = `Olá, <b>${name}</b>! Ficamos felizes com a sua visita. Quer que eu te explique o site? 🌍🐉`;
    }
  });
});

// Respostas dinâmicas do assistente dragão
function askDragon(topic) {
  const bubble = document.querySelector('#dragon-bubble');
  if (topic === 'curso') {
    bubble.innerHTML = "O curso de <b>Informática para Internet</b> ensina programação web, banco de dados e design para você criar sites e apps incríveis! 💻";
  } else if (topic === 'exposicoes') {
    bubble.innerHTML = "Aqui abaixo estão os melhores projetos do ano! Jogos de cartas, testes vocacionais e até robótica. Clique em 'Saiba mais'! 🎮🚀";
  }
}
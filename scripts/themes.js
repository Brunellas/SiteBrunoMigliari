/* =================== themes.js =================== */

const themeConfig = {
  underground: {
    logo: 'images/logo.png',
    banner: 'images/brick-wall2.webp',
    colors: {
      primary: '#9c2fa3',
      background: 'rgb(44, 44, 44)',
    },
    fonts: {
      headings: "'JetBrains Mono', monospace",
      body: "'Roboto', sans-serif"
    }
  },
  corporativo: {
    logo: 'images/logo-corporativo.png',
    banner: 'images/banner-corporativo-teste.webp',
    colors: {
      primary: '#0055aa',
      background: '#f4f4f4',
    },
    fonts: {
      headings: "'Reem Kufi', sans-serif",
      body: "'Roboto', sans-serif"
    }
  },
  minimalista: {
    logo: 'images/logo-minimal.png',
    banner: 'images/banner-minimal.jpg',
    colors: {
      primary: '#222222',
      background: '#fafafa',
    },
    fonts: {
      headings: "'Montserrat', sans-serif",
      body: "'Montserrat', sans-serif"
    }
  }
};

const overlay = document.getElementById('theme-transition-overlay');

function applyTheme(themeName) {
  const theme = themeConfig[themeName];
  if (!theme) return;

  // Verifica se o tema já está ativo
  const currentThemeClass = Array.from(document.body.classList).find(cls =>
    cls.startsWith('theme-')
  );

  const currentTheme = currentThemeClass ? currentThemeClass.replace('theme-', '') : null;

  const isSameTheme = currentTheme === themeName;

  const switchTheme = () => {
    // Troca a classe do body
    document.body.classList.remove('theme-underground', 'theme-corporativo', 'theme-minimalista');
    document.body.classList.add(`theme-${themeName}`);

    // Atualiza variáveis CSS globais
    const root = document.documentElement.style;
    root.setProperty('--cor1', theme.colors.primary);
    root.setProperty('--cor2', theme.colors.background);
    root.setProperty('--font-headings', theme.fonts.headings);
    root.setProperty('--font-body', theme.fonts.body);
    root.setProperty('--link-shadow-color', theme.colors.primary);

    // Atualiza a logo
    const logoImg = document.querySelector('.logo img');
    if (logoImg) logoImg.src = theme.logo;

    // Atualiza o background do banner
    const banner = document.querySelector('.home-banner');
    if (banner) banner.style.backgroundImage = `url(${theme.banner})`;

    // Atualiza imagem do desenvolvedor web
    const devWebImg = document.querySelector('.desenvolvedor-web img');
    if (devWebImg) devWebImg.src = theme.desenvolvedorweb || 'images/desenvolvedor-web.png';
  };

  // Se o mesmo tema já está ativo, apenas troca sem animação
  if (isSameTheme) {
    switchTheme();
    return;
  }

  // Caso contrário, faz a animação de fade
  overlay.classList.add('active');

  setTimeout(() => {
    switchTheme();

    // Etapa 3: Fade-out
    setTimeout(() => {
      overlay.classList.remove('active');
    }, 100);
  }, 400);
}


// Aplica tema padrão ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
  applyTheme('underground');
});

// Event listeners para troca de tema
document.querySelectorAll('[data-theme]').forEach(button => {
  button.addEventListener('click', () => {
    const selectedTheme = button.getAttribute('data-theme');
    applyTheme(selectedTheme);
  });
});

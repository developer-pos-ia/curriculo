    // Tema White / Dark
    const root = document.documentElement;
    const btnLight = document.getElementById('btnLight');
    const btnDark = document.getElementById('btnDark');
    const setTheme = (theme) => {
      root.setAttribute('data-theme', theme);
      localStorage.setItem('cv-theme', theme);
      btnLight.classList.toggle('active', theme === 'light');
      btnDark.classList.toggle('active', theme === 'dark');
    };
    btnLight.addEventListener('click', () => setTheme('light'));
    btnDark.addEventListener('click', () => setTheme('dark'));
    setTheme(localStorage.getItem('cv-theme') || 'light');

    // Efeito de digitação na frase de efeito
    const phrases = [
      '"Dados bem organizados viram decisões melhores."',
      '"Automatizar o repetitivo para focar no que importa."',
      '"Transformo planilhas em respostas."'
    ];
    const typed = document.getElementById('typed');
    let p = 0, c = 0, deleting = false;
    function type() {
      const current = phrases[p];
      typed.textContent = current.substring(0, c);
      if (!deleting && c < current.length) { c++; setTimeout(type, 55); }
      else if (!deleting) { deleting = true; setTimeout(type, 2200); }
      else if (c > 0) { c--; setTimeout(type, 25); }
      else { deleting = false; p = (p + 1) % phrases.length; setTimeout(type, 400); }
    }
    type();

    // Revelação ao rolar + barras de idioma
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        entry.target.querySelectorAll('.bar span').forEach(bar => {
          bar.style.width = bar.dataset.level + '%';
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Ano automático
    document.getElementById('year').textContent = new Date().getFullYear();
  
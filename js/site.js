// Ruptura: abas dos heróis, menu do celular e a seção acesa na barra. A página se lê inteira sem este arquivo.
(() => {
  'use strict';

  const raiz = document.documentElement;

  /* ---------- Heróis em abas, montadas a partir dos <section class="ficha"> ---------- */
  const fichas = [...document.querySelectorAll('.ficha')];
  const lista = document.querySelector('.abas');
  let atual = 0;

  // Busca as imagens antes do clique: a ficha escondida só carrega quando alguém chega perto da aba.
  const prepara = (ficha) => ficha && ficha.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });

  const escolhe = (i, comFoco) => {
    if (i !== atual) raiz.style.setProperty('--lado', i > atual ? 1 : -1);
    atual = i;
    fichas.forEach((ficha, k) => {
      const dela = k === i;
      ficha.classList.toggle('ativa', dela);
      abas[k].setAttribute('aria-selected', dela);
      abas[k].tabIndex = dela ? 0 : -1;
    });
    prepara(fichas[i]);
    if (comFoco) abas[i].focus({ preventScroll: true });
  };

  const abas = fichas.map((ficha, i) => {
    const { nome } = ficha.dataset;
    const aba = document.createElement('button');
    aba.type = 'button';
    aba.className = 'aba';
    aba.id = `aba-${ficha.id}`;
    aba.style.cssText = ficha.style.cssText;
    aba.setAttribute('role', 'tab');
    aba.setAttribute('aria-controls', ficha.id);
    aba.innerHTML = `<span class="aba-quadro"><img src="img/herois/${ficha.id}-rosto.webp" width="350" height="227" alt="" loading="lazy" decoding="async"></span><span class="aba-nome"></span>`;
    const letreiro = aba.querySelector('.aba-nome');
    letreiro.textContent = nome;
    letreiro.translate = false;
    aba.addEventListener('click', () => {
      escolhe(i);
      history.replaceState(null, '', `#${ficha.id}`);
    });
    aba.addEventListener('pointerenter', () => prepara(ficha));
    aba.addEventListener('focus', () => prepara(ficha));
    ficha.setAttribute('role', 'tabpanel');
    ficha.setAttribute('aria-labelledby', aba.id);
    return aba;
  });

  if (lista && abas.length) {
    lista.setAttribute('role', 'tablist');
    lista.setAttribute('aria-label', 'Escolha o herói');
    lista.append(...abas);
    lista.addEventListener('keydown', (e) => {
      const n = abas.length;
      const vai = { ArrowRight: (atual + 1) % n, ArrowLeft: (atual - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
      if (vai === undefined) return;
      e.preventDefault();
      escolhe(vai, true);
    });

    // Link direto para um herói: ruptura/#talho
    const pelaMarca = () => {
      const i = fichas.findIndex((f) => `#${f.id}` === location.hash);
      if (i < 0) return;
      escolhe(i);
      fichas[i].scrollIntoView({ behavior: 'instant' });
    };
    escolhe(Math.max(0, fichas.findIndex((f) => f.classList.contains('ativa'))));
    pelaMarca();
    addEventListener('hashchange', pelaMarca);
  }

  /* ---------- Menu do celular ---------- */
  const menu = document.querySelector('.menu');
  if (menu) {
    const fecha = () => { menu.open = false; };
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) fecha(); });
    menu.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !menu.open) return;
      fecha();
      menu.querySelector('summary').focus();
    });
    document.addEventListener('pointerdown', (e) => { if (menu.open && !menu.contains(e.target)) fecha(); });
  }

  /* ---------- Seção acesa na barra ---------- */
  const links = new Map();
  document.querySelectorAll('.barra a[href^="#"]:not(.barra-marca)').forEach((a) => {
    const id = a.hash.slice(1);
    links.set(id, [...(links.get(id) || []), a]);
  });
  const marca = (id) => links.forEach((as, k) => as.forEach((a) => {
    if (k === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }));
  const olho = new IntersectionObserver((vistas) => {
    vistas.forEach((v) => { if (v.isIntersecting) marca(v.target.id); });
  }, { rootMargin: '-40% 0px -59% 0px' });
  document.querySelectorAll('main > section').forEach((s) => olho.observe(s));
})();

document.addEventListener('DOMContentLoaded', () => {
  // Topbar e Barra de Progresso
  const topbar = document.getElementById('topbar');
  const progress = document.querySelector('.scroll-progress');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    topbar.classList.toggle('scrolled', y > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = max > 0 ? `${(y / max) * 100}%` : '0%';
  }, { passive: true });

  // Menu Mobile Animado
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');

  navToggle?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.innerHTML = isOpen ? '<i class="ph ph-x"></i>' : '<i class="ph ph-list"></i>';
  });

  nav?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.innerHTML = '<i class="ph ph-list"></i>';
    });
  });

  // Animação Reveal de Scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Contador Numérico Animado no Hero-card
  const counters = document.querySelectorAll('[data-counter]');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.counter);
      const duration = 1200;
      const start = performance.now();
      function tick(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = Math.round(target * eased).toString().padStart(2, '0');
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: .55 });
  counters.forEach(c => counterObserver.observe(c));

  // Tilt suave (Interatividade 3D) no Hero-card
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('pointermove', e => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });

  // Resumo Financeiro Sonos (R$ 6.000,00)
  const formatMoney = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const shell = document.querySelector('.budget-shell');

  if (shell) {
    const cards = shell.querySelectorAll('.calc-module');
    const summary = shell.querySelector('.js-summary');
    const totalEl = shell.querySelector('.js-total');
    const halvesEl = shell.querySelectorAll('.js-half');
    const whatsappBtn = shell.querySelector('.js-whatsapp');

    let total = 0;
    const names = [];
    summary.innerHTML = '';

    cards.forEach(card => {
      const price = Number(card.dataset.price);
      total += price;
      names.push(card.dataset.name);

      const row = document.createElement('div');
      row.className = 'sum-row';
      row.innerHTML = `<span>${card.dataset.name}</span><b>${formatMoney(price)}</b>`;
      summary.appendChild(row);
    });

    totalEl.textContent = formatMoney(total);
    halvesEl.forEach(el => el.textContent = formatMoney(total / 2));

    if (whatsappBtn) {
      const phoneNumber = '5577000000000'; // Substitua pelo seu número com DDD
      const msg = `Olá Carlos! Aprovo a proposta do site completo da *Sonos Colchões* no valor total de ${formatMoney(total)} (${names.join(', ')}). Podemos iniciar?`;
      whatsappBtn.href = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(msg)}`;
    }
  }

  // Impressão / Salvar PDF
  document.querySelectorAll('.action-print').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      window.print();
    });
  });
});

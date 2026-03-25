(function(){
  const btn = document.querySelector('[data-mobile-menu-button]');
  const panel = document.querySelector('[data-mobile-menu]');
  const body = document.body;

  function closeMenu(){
    if(panel){ panel.classList.remove('open'); }
    if(btn){ btn.setAttribute('aria-expanded','false'); btn.textContent = 'menu'; }
    body.classList.remove('menu-open');
  }

  function openMenu(){
    if(panel){ panel.classList.add('open'); }
    if(btn){ btn.setAttribute('aria-expanded','true'); btn.textContent = 'close'; }
    body.classList.add('menu-open');
  }

  if (btn && panel) {
    btn.addEventListener('click', function(){
      const isOpen = panel.classList.contains('open');
      if (isOpen) closeMenu();
      else openMenu();
    });

    document.addEventListener('click', function(event){
      if (!panel.classList.contains('open')) return;
      if (panel.contains(event.target) || btn.contains(event.target)) return;
      closeMenu();
    });

    window.addEventListener('resize', function(){
      if (window.innerWidth >= 1024) closeMenu();
    });

    document.addEventListener('keydown', function(event){
      if (event.key === 'Escape') closeMenu();
    });
  }

  document.querySelectorAll('[data-mobile-menu] a').forEach(function(link){
    link.addEventListener('click', closeMenu);
  });

  document.querySelectorAll('[data-card-link]').forEach(function(card){
    const href = card.getAttribute('data-card-link');
    if (!href) return;
    const go = function(){ window.location.href = href; };
    card.addEventListener('click', function(event){
      if (event.target.closest('a, button, input, label, select, textarea')) return;
      go();
    });
    card.addEventListener('keydown', function(event){
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        go();
      }
    });
  });
})();

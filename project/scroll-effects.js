(() => {
  const selectors = [
    'main section', '.page-header', '.stats', '.stat-card', '.meal-card',
    '.recipe-card', '.fridge-item', '.shopping-card', '.planner-card',
    '.feature-card', '.process-card', '.section-heading', '.section-head', '.add-row', '.search-row', 'footer'
  ];

  const nodes = [...document.querySelectorAll(selectors.join(','))]
    .filter((node, index, list) => list.indexOf(node) === index && !node.closest('.hero'));

  nodes.forEach((node, index) => {
    node.classList.add('reveal-on-scroll');
    node.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 75}ms`);
  });

  if (!('IntersectionObserver' in window)) {
    nodes.forEach(node => node.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  nodes.forEach(node => observer.observe(node));
})();

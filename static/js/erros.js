// Erros page logic - filtros
(function() {
  const chipsMateria = document.querySelectorAll('[data-filtro="materia"]');
  const chipsStatus = document.querySelectorAll('[data-filtro="status"]');
  const items = document.querySelectorAll('.erro-item');

  let filtroMateria = 'todas';
  let filtroStatus = 'pendentes';

  function applyFilters() {
    items.forEach(item => {
      const materia = item.dataset.materia;
      const status = item.dataset.status;

      const matchMateria = filtroMateria === 'todas' || materia === filtroMateria;
      const matchStatus = filtroStatus === 'pendentes' && (status === 'errou1' || status === 'errou2' || status === 'errou3')
        || filtroStatus === 'revisao' && status === 'revisao'
        || filtroStatus === 'dominadas' && status === 'dominada'
        || filtroStatus === 'pendentes'; // default

      item.style.display = (matchMateria && matchStatus) ? '' : 'none';
    });
  }

  function setActive(chips, value) {
    chips.forEach(c => {
      c.classList.toggle('active', c.dataset.valor === value);
    });
  }

  chipsMateria.forEach(chip => {
    chip.addEventListener('click', () => {
      filtroMateria = chip.dataset.valor;
      setActive(chipsMateria, filtroMateria);
      applyFilters();
    });
    chip.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        chip.click();
      }
    });
  });

  chipsStatus.forEach(chip => {
    chip.addEventListener('click', () => {
      filtroStatus = chip.dataset.valor;
      setActive(chipsStatus, filtroStatus);
      applyFilters();
    });
    chip.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        chip.click();
      }
    });
  });
})();
// Questão logic
(function() {
  const GABARITO = '{{ .Params.gabarito }}';
  const botoes = [...document.querySelectorAll('#alternativas .alt')];
  const confirmar = document.getElementById('confirmar');
  const marcarRevisar = document.getElementById('marcar-revisar');
  const resultado = document.getElementById('resultado');
  let escolhida = null;

  function escolher(letra) {
    escolhida = letra;
    botoes.forEach(b => {
      const isSelected = b.dataset.letra === letra;
      b.classList.toggle('sel', isSelected);
      b.setAttribute('aria-checked', isSelected);
    });
    confirmar.disabled = false;
  }

  function responder() {
    if (!escolhida) return;

    botoes.forEach(b => {
      b.disabled = true;
      if (b.dataset.letra === GABARITO) {
        b.classList.add('certo');
      } else if (b.dataset.letra === escolhida) {
        b.classList.add('errado');
      }
    });

    confirmar.disabled = true;
    marcarRevisar.disabled = true;

    const acertou = escolhida === GABARITO;
    resultado.className = 'card resultado ' + (acertou ? 'acerto' : 'erro');
    resultado.classList.remove('hidden');
    resultado.innerHTML = acertou
      ? '<p class="resultado-label">Resultado</p><p class="resultado-texto"><strong style="color:var(--ok)">Você acertou.</strong></p>'
      : '<p class="resultado-label">Resultado</p><p class="resultado-texto"><strong style="color:var(--erro)">Você marcou ' + escolhida + '.</strong> <span class="muted">O gabarito é ' + GABARITO + '.</span></p><div class="feedback">Preencha aqui o comentário da questão.</div>';

    // Scroll to result
    resultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  botoes.forEach(b => b.addEventListener('click', () => escolher(b.dataset.letra)));
  confirmar.addEventListener('click', responder);
  marcarRevisar.addEventListener('click', () => {
    alert('Marcado para revisão! (Implementar salvamento no localStorage)');
  });

  document.addEventListener('keydown', e => {
    const k = e.key.toUpperCase();
    if (['A','B','C','D','E'].includes(k)) escolher(k);
    if (e.key === 'Enter' && !confirmar.disabled) responder();
  });

  // Timer
  const timerEl = document.getElementById('timer');
  if (timerEl) {
    let segundos = parseTime(timerEl.textContent);
    const interval = setInterval(() => {
      segundos--;
      if (segundos < 0) {
        clearInterval(interval);
        timerEl.textContent = '00:00';
        return;
      }
      timerEl.textContent = formatTime(segundos);
    }, 1000);
  }

  function parseTime(str) {
    const parts = str.split(':').map(Number);
    return parts.length === 2 ? parts[0] * 60 + parts[1] : 0;
  }

  function formatTime(s) {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  }
})();
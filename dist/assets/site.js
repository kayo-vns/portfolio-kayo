const form = document.querySelector('#risk-form');

if (form) {
  const output = document.querySelector('#risk-result');
  function classifyAccess() {
    const { failure, late, blocked } = form.elements;
    const reasons = [];
    if (failure.checked) reasons.push('falha no acesso');
    if (late.checked) reasons.push('fora do horário permitido');
    if (blocked.checked) reasons.push('origem bloqueada');

    let level = 'Normal';
    if (blocked.checked || (failure.checked && late.checked)) {
      level = 'Crítico';
    } else if (failure.checked || late.checked) {
      level = 'Suspeito';
    }

    output.dataset.level = level;
    output.querySelector('b').textContent = level;
    output.querySelector('span').textContent = reasons.length
      ? 'Sinais observados: ' + reasons.join(', ') + '.'
      : 'Nenhum sinal de risco.';
  }

  form.addEventListener('change', classifyAccess);
  window.addEventListener('pageshow', classifyAccess);
  classifyAccess();
}

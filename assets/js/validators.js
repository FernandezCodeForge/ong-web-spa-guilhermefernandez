// Validação e consistência dos formulários
function setInvalid(fieldEl, invalid){
  const wrapper = fieldEl.closest('.field');
  if(!wrapper) return;
  wrapper.dataset.invalid = invalid ? 'true' : 'false';
}

function showToast(msg){
  let t = document.querySelector('.toast');
  if(!t){
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.dataset.show = 'true';
  setTimeout(()=> t.dataset.show='false', 2200);
}

export function setupContatoForm(){
  const form = document.querySelector('#formContato');
  if(!form) return;

  const nome = form.querySelector('#nome');
  const email = form.querySelector('#email');
  const telefone = form.querySelector('#telefone');
  const mensagem = form.querySelector('#mensagem');
  const newsletter = form.querySelector('#newsletter');

  // Regex simples para telefone BR: (DD) 9?XXXX-XXXX ou sequências limpas
  const telRegex = /^(\(\d{2}\)\s?)?(9?\d{4})-?\d{4}$/;

  // Auto-save do rascunho
  const DRAFT_KEY = 'contato:draft';
  const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
  if(draft.nome) nome.value = draft.nome;
  if(draft.email) email.value = draft.email;
  if(draft.telefone) telefone.value = draft.telefone;
  if(draft.mensagem) mensagem.value = draft.mensagem;
  if(typeof draft.newsletter === 'boolean') newsletter.checked = draft.newsletter;

  form.addEventListener('input', ()=>{
    localStorage.setItem(DRAFT_KEY, JSON.stringify({
      nome: nome.value, email: email.value, telefone: telefone.value,
      mensagem: mensagem.value, newsletter: newsletter.checked
    }));
  });

  form.addEventListener('submit', (e)=>{
    e.preventDefault();

    // Regras base
    const nomeOk = nome.value.trim().length >= 3;
    setInvalid(nome, !nomeOk);

    const msgOk = mensagem.value.trim().length >= 10;
    setInvalid(mensagem, !msgOk);

    const telOk = !telefone.value || telRegex.test(telefone.value.trim());
    setInvalid(telefone, !telOk);

    // Consistência: se newsletter = true, e-mail passa a ser obrigatório e válido
    const emailVal = email.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailOk = (!newsletter.checked && !emailVal) || (emailVal && emailRegex.test(emailVal));
    setInvalid(email, !emailOk);

    // Se telefone preenchido, reforçar DDI/DD obrigatórios? (opcional) — já validado no regex simples

    const tudoOk = nomeOk && msgOk && telOk && emailOk;
    if(!tudoOk){
      showToast('Corrija os campos destacados.');
      return;
    }

    // Sucesso: limpar rascunho & simular envio
    localStorage.removeItem(DRAFT_KEY);
    form.reset();
    showToast('Mensagem enviada com sucesso!');
  });
}

// Doações (lista + localStorage) com consistência:
// - termos precisa estar marcado
// - valor mínimo respeitado
export function setupDoacoes(){
  const form = document.querySelector('#formDoacao');
  const lista = document.querySelector('#listaDoacoes');
  const total = document.querySelector('#totalDoacoes');
  if(!form || !lista) return;

  const KEY = 'doacoes:list';
  let data = JSON.parse(localStorage.getItem(KEY) || '[]');

  function render(){
    lista.innerHTML = '';
    let soma = 0;
    data.forEach((d, i)=>{
      soma += Number(d.valor)||0;
      const card = document.createElement('div');
      card.className = 'panel';
      card.innerHTML = \`
        <strong>\${d.tipo}</strong> — R$ \${Number(d.valor).toFixed(2)}<br />
        <small>\${d.nome} • \${d.email}</small>
        <div style="margin-top:8px; display:flex; gap:8px">
          <button data-rm="\${i}" class="btn-secondary">Remover</button>
        </div>
      \`;
      lista.appendChild(card);
    });
    total.textContent = data.length ? \`Total: R$ \${soma.toFixed(2)}\` : 'Nenhuma doação adicionada.';
  }

  render();

  lista.addEventListener('click', (e)=>{
    const btn = e.target.closest('[data-rm]');
    if(!btn) return;
    const i = Number(btn.dataset.rm);
    data.splice(i,1);
    localStorage.setItem(KEY, JSON.stringify(data));
    render();
  });

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const nome = form.nomeD.value.trim();
    const email = form.emailD.value.trim();
    const valor = Number(form.valor.value);
    const tipo = form.tipo.value;
    const termos = form.termos.checked;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const nomeOk = nome.length >= 3;
    const emailOk = emailRegex.test(email);
    const valorOk = !isNaN(valor) && valor >= 5;
    const tipoOk = !!tipo;
    const termosOk = termos === true;

    const checks = [
      ['nomeD', nomeOk],
      ['emailD', emailOk],
      ['valor', valorOk],
      ['tipo', tipoOk],
      ['termos', termosOk],
    ];
    checks.forEach(([id, ok])=>{
      const el = form.querySelector('#'+id);
      if(!el) return;
      const field = el.closest('.field') || el.parentElement;
      if(field) field.dataset.invalid = ok ? 'false' : 'true';
    });

    if(!(nomeOk && emailOk && valorOk && tipoOk && termosOk)){
      showToast('Verifique os campos obrigatórios e aceite os termos.');
      return;
    }

    data.push({nome, email, valor, tipo, ts: Date.now()})
    localStorage.setItem(KEY, JSON.stringify(data));
    form.reset();
    render();
    showToast('Doação adicionada!');
  });
}

// Templates em JS (retornam strings HTML)
export const templates = {
  home(){
    return `
    <section class="grid grid-2">
      <div class="panel">
        <h1>Bem-vindo à ONG Verde&Laranja</h1>
        <p>Projeto acadêmico (Entrega III) com SPA, templates, validação avançada,
           armazenamento local e interações.</p>
        <a href="#/projetos" class="btn">Ver projetos</a>
      </div>
      <div class="panel">
        <h2>Transparência</h2>
        <p>Simulamos KPIs e boas práticas de UX. Todos os dados são fictícios.</p>
        <a href="#/doacoes" class="btn-secondary">Fazer doação</a>
      </div>
    </section>`;
  },
  projetos(){
    return `
    <section class="grid grid-2">
      <div class="panel">
        <h2>Projeto Reflorestar</h2>
        <p>Meta: plantar 5.000 árvores em áreas urbanas até 2026.</p>
      </div>
      <div class="panel">
        <h2>Projeto Capacitar</h2>
        <p>Workshops de tecnologia para jovens (HTML, CSS, JS).</p>
      </div>
    </section>`;
  },
  doacoes(){
    return `
    <section class="panel">
      <h1>Doações</h1>
      <p>Simulação de carrinho local com persistência em <code>localStorage</code>.</p>
      <form id="formDoacao" class="form" novalidate>
        <div class="field">
          <label for="nomeD">Nome completo</label>
          <input id="nomeD" name="nomeD" required minlength="3" placeholder="Seu nome"/>
          <span class="field__error">Informe seu nome (mín. 3 caracteres).</span>
        </div>
        <div class="field">
          <label for="emailD">E-mail</label>
          <input id="emailD" name="emailD" type="email" required placeholder="voce@exemplo.com"/>
          <span class="field__error">Informe um e-mail válido.</span>
        </div>
        <div class="grid">
          <div class="field">
            <label for="valor">Valor (R$)</label>
            <input id="valor" name="valor" type="number" min="5" step="1" required placeholder="50"/>
            <span class="field__error">Valor mínimo: R$ 5.</span>
          </div>
          <div class="field">
            <label for="tipo">Tipo</label>
            <select id="tipo" name="tipo" required>
              <option value="">Selecione…</option>
              <option value="Unica">Única</option>
              <option value="Mensal">Mensal</option>
            </select>
            <span class="field__error">Selecione um tipo.</span>
          </div>
        </div>
        <div class="field">
          <label><input type="checkbox" id="termos" /> Aceito os termos</label>
          <span class="field__error">Você precisa aceitar os termos.</span>
        </div>
        <button class="btn" type="submit">Adicionar</button>
      </form>

      <hr style="border:1px solid var(--border); margin:16px 0" />

      <div id="listaDoacoes" class="grid"></div>
      <p id="totalDoacoes" style="margin-top:8px"></p>
    </section>`;
  },
  contato(){
    return `
    <section class="panel">
      <h1>Contato</h1>
      <p>Formulário com verificação de consistência: se marcar newsletter, exige e-mail; telefone BR validado opcional; mensagem mínima.</p>
      <form id="formContato" class="form" novalidate>
        <div class="field">
          <label for="nome">Nome completo</label>
          <input id="nome" name="nome" required minlength="3" placeholder="Seu nome"/>
          <span class="field__error">Nome deve ter pelo menos 3 caracteres.</span>
        </div>
        <div class="field">
          <label for="email">E-mail</label>
          <input id="email" name="email" type="email" placeholder="voce@exemplo.com"/>
          <span class="field__hint">Obrigatório apenas se você assinar a newsletter.</span>
          <span class="field__error">E-mail inválido.</span>
        </div>
        <div class="field">
          <label for="telefone">Telefone (BR)</label>
          <input id="telefone" name="telefone" placeholder="(11) 91234-5678"/>
          <span class="field__hint">Opcional. Ex.: (43) 92001-5135</span>
          <span class="field__error">Telefone inválido.</span>
        </div>
        <div class="field">
          <label for="mensagem">Mensagem</label>
          <textarea id="mensagem" name="mensagem" rows="4" required minlength="10" placeholder="Como podemos ajudar?"></textarea>
          <span class="field__error">Mensagem mínima de 10 caracteres.</span>
        </div>
        <div class="field">
          <label><input type="checkbox" id="newsletter"/> Assinar newsletter</label>
        </div>
        <button class="btn" type="submit">Enviar</button>
      </form>
    </section>`;
  },
  notFound(){
    return `<section class="panel"><h1>404</h1><p>Página não encontrada.</p></section>`;
  }
};

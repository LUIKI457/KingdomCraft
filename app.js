(() => {
  const form = document.querySelector('#applicationForm');
  const status = document.querySelector('#formStatus');
  const submitButton = document.querySelector('#submitButton');
  const menuToggle = document.querySelector('#menuToggle');
  const nav = document.querySelector('#mainNav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (!form || !status || !submitButton) return;

  const config = window.KINGDOM_CONFIG || {};
  const configured = Boolean(
    config.supabaseUrl &&
    config.supabaseAnonKey &&
    /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(config.supabaseUrl)
  );

  const setStatus = (message, kind) => {
    status.textContent = message;
    status.className = 'form-status ' + (kind || '');
  };

  form.addEventListener('submit', async event => {
    event.preventDefault();
    setStatus('', '');

    if (!form.reportValidity()) {
      setStatus('Confira os campos obrigatórios antes de enviar.', 'error');
      return;
    }

    if (!configured) {
      setStatus('O formulário ainda não está conectado ao banco de inscrições. A equipe precisa configurar o Supabase antes de receber cadastros.', 'error');
      return;
    }

    const nickname = form.elements.playerName.value.trim();
    if (!/^[A-Za-z0-9_]{3,16}$/.test(nickname)) {
      setStatus('O nick precisa ter de 3 a 16 caracteres: letras, números ou _.', 'error');
      form.elements.playerName.focus();
      return;
    }

    const payload = {
      minecraft_nick: nickname,
      discord: form.elements.discord.value.trim() || null,
      about: form.elements.about.value.trim(),
      status: 'pending',
      rules_accepted: form.elements.rulesAccepted.checked
    };

    submitButton.disabled = true;
    submitButton.textContent = 'Enviando inscrição…';

    try {
      const baseUrl = config.supabaseUrl.replace(/\/$/, '');
      const response = await fetch(baseUrl + '/rest/v1/' + encodeURIComponent(config.applicationsTable || 'applications'), {
        method: 'POST',
        headers: {
          apikey: config.supabaseAnonKey,
          Authorization: 'Bearer ' + config.supabaseAnonKey,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        let detail = '';
        try {
          const body = await response.json();
          detail = body.message || body.details || body.hint || '';
        } catch (_) {}
        throw new Error(detail || 'O banco recusou a inscrição. Confira as configurações e tente novamente.');
      }

      form.reset();
      setStatus('Inscrição enviada! Sua solicitação ficou registrada como pendente de análise.', 'success');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Não foi possível enviar. Tente novamente.', 'error');
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Enviar inscrição <span aria-hidden="true">→</span>';
    }
  });
})();

// nav background on scroll
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 40){
      nav.style.background = 'rgba(0,0,0,0.92)';
      nav.style.borderBottom = '1px solid rgba(242,240,234,0.08)';
    } else {
      nav.style.background = 'linear-gradient(to bottom, rgba(0,0,0,0.85), transparent)';
      nav.style.borderBottom = 'none';
    }
  });

  // reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});
  revealEls.forEach(el => io.observe(el));

  // contact form (contato.html) -> envia dados para o WhatsApp
  const WHATSAPP_NUMERO = '5511988786815'; // +55 11 98878-6815

  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // limpa erros anteriores
      contactForm.querySelectorAll('.form-field.field-error').forEach(f => f.classList.remove('field-error'));

      const nomeEl = document.getElementById('nome');
      const emailEl = document.getElementById('email');
      const telefoneEl = document.getElementById('telefone');
      const assuntoSelectEl = document.getElementById('assunto');
      const mensagemEl = document.getElementById('mensagem');

      const nome = nomeEl.value.trim();
      const email = emailEl.value.trim();
      const telefone = telefoneEl.value.trim();
      const assuntoLabel = assuntoSelectEl.options[assuntoSelectEl.selectedIndex]?.text || '';
      const mensagem = mensagemEl.value.trim();

      const status = document.getElementById('formStatus');

      let firstInvalid = null;
      const markInvalid = (el) => {
        const field = el.closest('.form-field');
        if(field){
          field.classList.add('field-error');
          if(!firstInvalid) firstInvalid = el;
        }
      };

      const emailValida = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      const telefoneValido = telefone.replace(/\D/g, '').length >= 10;

      if(!nome) markInvalid(nomeEl);
      if(!email || !emailValida) markInvalid(emailEl);
      if(!telefone || !telefoneValido) markInvalid(telefoneEl);
      if(!assuntoSelectEl.value) markInvalid(assuntoSelectEl);
      if(!mensagem) markInvalid(mensagemEl);

      if(firstInvalid){
        status.textContent = 'Preencha todos os campos obrigatórios corretamente.';
        status.style.color = 'var(--blood)';
        firstInvalid.focus();
        return;
      }

      const texto =
        `Olá, Wolf Lobo Records!\n` +
        `Nome: ${nome}\n` +
        `E-mail: ${email}\n` +
        `Telefone: ${telefone}\n` +
        `Assunto: ${assuntoLabel}\n` +
        `Mensagem: ${mensagem}`;

      const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;

      status.textContent = 'Abrindo o WhatsApp...';
      status.style.color = 'var(--bone)';

      window.open(url, '_blank', 'noopener');

      contactForm.reset();
      document.getElementById('whatsappHint').innerHTML = '';
    });
    contactForm.querySelectorAll('input, select, textarea').forEach(el => {
      el.addEventListener('input', () => {
        const field = el.closest('.form-field');
        if(field) field.classList.remove('field-error');
      });
      el.addEventListener('change', () => {
        const field = el.closest('.form-field');
        if(field) field.classList.remove('field-error');
      });
    });
  }

  // whatsapp hint conforme assunto (parceria / imprensa)
  const assuntoSelect = document.getElementById('assunto');
  const whatsappHint = document.getElementById('whatsappHint');
  if(assuntoSelect && whatsappHint){
    assuntoSelect.addEventListener('change', () => {
      if(assuntoSelect.value === 'parceria' || assuntoSelect.value === 'imprensa'){
        whatsappHint.innerHTML = `Prefere mais rápido? <a href="https://wa.me/${WHATSAPP_NUMERO}" target="_blank" rel="noopener">Chama no WhatsApp — (11) 98878-6815</a>`;
      } else {
        whatsappHint.innerHTML = '';
      }
    });
  }

// elementos
const modal = document.querySelector("[data-modal]");
const openBtn = document.querySelector("[data-open]");
const closeBtn = document.querySelector("[data-close]");
const input = document.getElementById("search-input");
const results = document.getElementById("results");
const searchBtn = document.getElementById("search-btn");

const toggle = (open) => {
  modal.classList.toggle("open", open);
  if (open) input.focus();
};

// abrir modal
openBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  toggle(true);
});

// fechar modal
closeBtn?.addEventListener("click", () => toggle(false));

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggle(false);
});

modal?.addEventListener("click", (e) => {
  e.target === modal && toggle(false);
});

// Newsletter
document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;
  if (email) {
    alert('Obrigado pela confiança em nossa equipe! Você ira receber tudo do bom e do melhor sempre!.');
    e.target.reset();
  }
});

// FAQ Expandível - Cuidados
document.querySelectorAll('.faq-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const parent = btn.closest('.faq-item-exp');
    parent.classList.toggle('active');
  });
});

// Formulário de Dúvidas
document.getElementById('duvidasForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;
  const duvida = e.target.querySelector('textarea').value;
  if (email && duvida) {
    alert('✅ Dúvida enviada! Jaja nós vem com tudo na mão pra você não passar mais perrengue chefe.');
    e.target.reset();
  }
});

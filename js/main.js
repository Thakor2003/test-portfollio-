document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  // Project / research filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.filter-row');
      group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      const targetGrid = document.querySelector(group.dataset.target);
      targetGrid.querySelectorAll('[data-tech],[data-category]').forEach(card => {
        const matches = filter === 'all' || card.dataset.tech === filter || card.dataset.category === filter;
        card.style.display = matches ? '' : 'none';
      });
    });
  });

  // Blog search
  const searchInput = document.getElementById('blogSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase();
      document.querySelectorAll('.blog-card').forEach(card => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(q) ? '' : 'none';
      });
    });
  }

  // Code copy buttons
  document.querySelectorAll('pre code').forEach(block => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    block.parentElement.style.position = 'relative';
    block.parentElement.appendChild(btn);
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(block.innerText);
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = 'Copy'), 1500);
    });
  });

  // Contact form (static - no backend wired yet)
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.innerHTML = '<p style="color:#00E5A0">Thanks! Message captured locally — connect this form to a backend (e.g. Formspree, or your own API route) to actually receive it.</p>';
    });
  }
});

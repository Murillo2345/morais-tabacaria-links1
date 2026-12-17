// Ano atual no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// Links externos sempre em nova aba e com segurança
document.querySelectorAll('a[href^="http"]').forEach(function (link) {
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

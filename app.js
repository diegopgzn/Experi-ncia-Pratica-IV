document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  const routes = {
    '/': '<h2>Bem-vindo!</h2><p>Esta é a página inicial acessível.</p>',
    '/about': '<h2>Sobre</h2><p>Informações sobre o projeto.</p>',
    '/contact': '<h2>Contato</h2><p>Entre em contato conosco.</p>'
  };
  function router() {
    const path = location.hash.slice(1) || '/';
    app.innerHTML = routes[path] || '<h2>Página não encontrada</h2>';
  }
  window.addEventListener('hashchange', router);
  router();
});

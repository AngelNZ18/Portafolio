(function(){
  const raiz = document.documentElement;
  const sistemaClaro = window.matchMedia('(prefers-color-scheme: light)').matches;
  let tema = sistemaClaro ? 'light' : 'dark';
  try{
    const guardado = localStorage.getItem('tema');
    if(guardado === 'light' || guardado === 'dark') tema = guardado;
  }catch(e){}

  raiz.setAttribute('data-bs-theme', tema);
  const meta = document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute('content', tema === 'light' ? '#FFF4EC' : '#120A21');

  if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    raiz.classList.add('animado');
    setTimeout(() => { if(!raiz.classList.contains('animado-listo')) raiz.classList.remove('animado'); }, 3000);
  }
})();

// Contador em tempo real desde 11 de junho de 2020
const startDate = new Date(2020, 5, 11, 0, 0, 0); // mês 5 = junho

function pad(n){ return n.toString().padStart(2,'0') }

function updateCounter(){
  const now = new Date();
  let diff = Math.floor((now - startDate)/1000); // segundos

  const years = Math.floor(diff / (365*24*3600));
  diff -= years * 365*24*3600;
  const days = Math.floor(diff / (24*3600));
  diff -= days * 24*3600;
  const hours = Math.floor(diff / 3600);
  diff -= hours * 3600;
  const minutes = Math.floor(diff / 60);
  const seconds = diff - minutes * 60;

  document.getElementById('years').textContent = years;
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = pad(hours);
  document.getElementById('minutes').textContent = pad(minutes);
  document.getElementById('seconds').textContent = pad(seconds);
}

updateCounter();
setInterval(updateCounter, 1000);

// Oculta a tela de carregamento após carregamento da página
function hideLoader(){
  const loader = document.getElementById('loader');
  if(!loader) return;
  // aguarda um pequeno delay para exibir a mensagem com carinho
  setTimeout(()=>{
    loader.classList.add('hidden');
    // permitir scroll após esconder
    document.documentElement.style.overflow = '';
  }, 4000);
}

if (document.readyState === 'complete') {
  hideLoader();
} else {
  window.addEventListener('load', hideLoader);
}

// trava o scroll enquanto o loader estiver visível
const _loaderInit = document.getElementById('loader');
if(_loaderInit) document.documentElement.style.overflow = 'hidden';


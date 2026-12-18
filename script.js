// Keep shared links clean while preserving navigation anchors and functional parameters.
const currentUrl = new URL(window.location.href);
let removedTracking = false;
for (const key of [...currentUrl.searchParams.keys()]) {
  if (key.toLowerCase().startsWith('utm_')) {
    currentUrl.searchParams.delete(key);
    removedTracking = true;
  }
}
if (removedTracking) {
  window.history.replaceState(window.history.state, '', currentUrl.pathname + currentUrl.search + currentUrl.hash);
}

const nav=document.querySelector('#primary-nav');
const menu=document.querySelector('.menu-toggle');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');nav.classList.add('open')}})
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
window.addEventListener('resize',()=>{if(window.innerWidth>=830)closeMenu()});
const copy=document.querySelector('.copy-button');
const status=document.querySelector('.copy-status');
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(copy.dataset.copy);status.textContent='Email address copied.'}catch{status.textContent='Please select and copy the email address.'}});
const links=[...document.querySelectorAll('#primary-nav a[href^="#"]')];
const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){links.forEach(link=>{if(link.getAttribute('href')==='#'+entry.target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})}}},{rootMargin:'-20% 0px -65% 0px'});
links.forEach(link=>{const target=document.querySelector(link.getAttribute('href'));if(target)observer.observe(target)});

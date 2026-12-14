const header=document.querySelector('.header'), toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('#navigation');
function close(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Ouvrir le menu');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');});
document.addEventListener('keydown',e=>{if(!nav.classList.contains('open'))return;if(e.key==='Escape'){close();toggle.focus();}if(e.key==='Tab'){const items=[toggle,...nav.querySelectorAll('a')],first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
nav.addEventListener('click',e=>{if(e.target.closest('a'))close();});
matchMedia('(min-width:801px)').addEventListener('change',close);
const onScroll=()=>header.classList.toggle('compact',scrollY>30);addEventListener('scroll',onScroll,{passive:true});onScroll();

header.classList.add('interactive');

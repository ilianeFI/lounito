import './intro.js';
import './header.js';
import './reveal.js';
import './filters.js';
import './form.js';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Cross-document transitions, with a short fallback for same-origin navigation.
if (!('onpagereveal' in window) && !reduced) document.addEventListener('click', event => {
 const a = event.target.closest('a');
 if (!a || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || a.target || a.hasAttribute('download')) return;
 const url = new URL(a.href);
 if (url.origin !== location.origin || url.pathname === location.pathname || !['http:','https:'].includes(url.protocol)) return;
 event.preventDefault(); document.body.classList.add('leaving'); setTimeout(() => location.assign(url), 180);
});
window.addEventListener('pageshow', () => document.body.classList.remove('leaving'));
if (!reduced && matchMedia('(pointer:fine)').matches) document.querySelectorAll('.btn').forEach(button => {
 button.addEventListener('pointermove', e => {const r=button.getBoundingClientRect();button.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.06}px, ${(e.clientY-r.top-r.height/2)*.1}px)`;});
 button.addEventListener('pointerleave', () => button.style.transform='');
});
const caseImage=document.querySelector('#case-image');
if(caseImage){const projects=[['MaboutiqueHome.png','Capture fournie d’une boutique en ligne'],['hotellApp.png','Capture fournie d’une application hôtelière'],['foseh.png','Capture fournie d’un site vitrine']];const i=Number(new URLSearchParams(location.search).get('project'));const item=projects[i]||projects[0];caseImage.src='assets/projects/'+item[0];caseImage.alt=item[1];}

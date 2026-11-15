const form=document.querySelector('#contact-form');
if(form){const service=new URLSearchParams(location.search).get('service');if([...form.service.options].some(o=>o.value===service))form.service.value=service;
function validate(field){let message='';if(!field.value.trim())message='Ce champ est requis.';else if(field.id==='email'&&field.validity.typeMismatch)message='Indiquez une adresse e-mail valide.';else if(field.id==='message'&&field.value.trim().length<20)message='Précisez votre projet en au moins 20 caractères.';field.setAttribute('aria-invalid',String(Boolean(message)));document.getElementById(field.id+'-error').textContent=message;return !message;}
const fields=[form.elements.name,form.elements.email,form.elements.message];fields.forEach(field=>{field.addEventListener('blur',()=>validate(field));field.addEventListener('input',()=>{if(field.getAttribute('aria-invalid')==='true')validate(field);document.querySelector('#form-status').hidden=true;});});
form.addEventListener('submit',event=>{event.preventDefault();const valid=fields.map(validate);if(valid.includes(false)){fields[valid.indexOf(false)].focus();return;}
// Integration hook: send new FormData(form) to your approved form-service endpoint.
// Await the HTTP response before displaying a real delivery confirmation; handle errors inline.
const status=document.querySelector('#form-status');status.textContent='Votre message est prêt. Démonstration uniquement : aucun message n’a été envoyé. Le service de contact doit encore être connecté.';status.hidden=false;status.focus();});}

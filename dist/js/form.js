const topic = document.querySelector('#contact-topic');
if (topic) {
  const services = new Map([
    ['web', 'votre site web'],
    ['apps', 'votre application'],
    ['seo', 'la visibilité de votre site'],
    ['conseil', 'votre stratégie numérique'],
    ['maintenance', 'la maintenance de votre site'],
    ['securite', 'votre déploiement'],
  ]);
  const service = services.get(new URLSearchParams(location.search).get('service'));
  if (service) topic.textContent = `Pour échanger sur ${service}, voici quelques repères.`;
}

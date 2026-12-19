// Simple interactions for Pawsitive Hope site
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for any anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
  });
  console.log('Pawsitive Hope site loaded - designed for hope and happy tails.');
});

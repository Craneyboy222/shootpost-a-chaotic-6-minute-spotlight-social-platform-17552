/* JavaScript content: JS code for handling application logic */
window.addEventListener('load', function() {
  console.log('Application Loaded');
  const spotlightTimer = document.querySelector('.spotlight-timer');
  let countdown = 360;
  setInterval(() => {
    countdown--;
    spotlightTimer.textContent = countdown;
    if (countdown <= 0) {
      countdown = 360;
      fetch('/api/posts/spotlight')
        .then(response => response.json())
        .then(data => displaySpotlight(data))
        .catch(error => console.error('Error fetching spotlight:', error));
    }
  }, 1000);

  function displaySpotlight(post) {
    const spotlightContainer = document.querySelector('.spotlight');
    spotlightContainer.innerHTML = `<h1>${post.title}</h1><p>${post.content}</p>`;
  }
});

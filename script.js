// REMOVE LOADER
window.onload = () => {
  const loader = document.getElementById("loader");
  loader.style.opacity = "0";

  setTimeout(() => {
    loader.style.display = "none";
  }, 500);
};

 const reels = document.querySelectorAll('.instagram-media');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('show');
      }
    });
  }, {
    threshold: 0.2
  });

  reels.forEach(el => observer.observe(el));

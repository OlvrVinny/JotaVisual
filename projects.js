// LOADER
window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// SCROLL DOS REELS
function scrollReels(direction) {
  const container = document.getElementById("reels");
  container.scrollBy({
    left: direction * 320,
    behavior: "smooth"
  });
}
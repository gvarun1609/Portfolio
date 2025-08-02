document.addEventListener("DOMContentLoaded", function () {
  const aboutBtn = document.getElementById("about-btn");

  // Navigate to About page with animation
  aboutBtn.addEventListener("click", () => {
    document.querySelector(".hero").classList.add("fade-out");
    setTimeout(() => {
      window.location.href = "about.html";
    }, 800); // Matches fadeOut animation duration
  });

  // Fix autoplay issues on some browsers
  const video = document.getElementById("bg-video");
  const playPromise = video.play();

  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        // Autoplay started
      })
      .catch((error) => {
        console.error("Autoplay prevented:", error);
        // Fallback logic
        video.controls = true;
      });
  }
});

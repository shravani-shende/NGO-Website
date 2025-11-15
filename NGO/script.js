const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const menu = document.querySelector(".nav-menu-links");
console.log(openMenu, closeMenu, menu);
//menu
openMenu.addEventListener("click", function () {
  menu.classList.remove("hidden");
});
closeMenu.addEventListener("click", function () {
  menu.classList.add("hidden");
});

// carosel
document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".carousel-slide");
  const prevButton = document.getElementById("prev");
  const nextButton = document.getElementById("next");
  let index = 0;
  let slideInterval;

  function showSlide(newIndex) {
    if (slides.length === 0) return; // Prevent errors if no slides exist

    slides[index].classList.remove("active"); // Hide current slide
    index = (newIndex + slides.length) % slides.length; // Loop around
    slides[index].classList.add("active"); // Show new slide
  }

  function startCarousel() {
    clearInterval(slideInterval); // Prevent multiple intervals
    slideInterval = setInterval(() => showSlide(index + 1), 5000);
  }

  // Manual navigation
  prevButton?.addEventListener("click", () => {
    showSlide(index - 1);
    startCarousel(); // Restart auto-sliding after manual navigation
  });

  nextButton?.addEventListener("click", () => {
    showSlide(index + 1);
    startCarousel();
  });

  // Start the carousel if there are slides
  if (slides.length > 0) {
    startCarousel();
  }
});

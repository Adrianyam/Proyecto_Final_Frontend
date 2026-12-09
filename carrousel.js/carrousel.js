const container = document.querySelector("#slide-container");
const slides = [...container.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".slide-indicator")];

let currentIndex = 0;
let scrollTimeout;

function setActiveDot(index) {
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

function goToSlide(index) {
  currentIndex = (index + slides.length) % slides.length;

  const containerBounds = container.getBoundingClientRect();
  const slideBounds = slides[currentIndex].getBoundingClientRect();
  const containerCenter =
    containerBounds.left + container.clientLeft + container.clientWidth / 2;
  const slideCenter = slideBounds.left + slideBounds.width / 2;

  container.scrollTo({
    left: container.scrollLeft + slideCenter - containerCenter,
    top: container.scrollTop,
    behavior: "smooth",
  });

  setActiveDot(currentIndex);
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", (event) => {
    event.preventDefault();
    goToSlide(index);
  });
});

container.addEventListener("scroll", () => {
  clearTimeout(scrollTimeout);

  scrollTimeout = setTimeout(() => {
    const containerBounds = container.getBoundingClientRect();
    const containerCenter = containerBounds.left + container.clientWidth / 2;
    const maxScrollLeft = container.scrollWidth - container.clientWidth;

    if (container.scrollLeft <= 1) {
      currentIndex = 0;
    } else if (maxScrollLeft - container.scrollLeft <= 1) {
      currentIndex = slides.length - 1;
    } else {
      currentIndex = slides.reduce((closestIndex, slide, index) => {
        const slideBounds = slide.getBoundingClientRect();
        const slideCenter = slideBounds.left + slideBounds.width / 2;
        const closestBounds = slides[closestIndex].getBoundingClientRect();
        const closestCenter = closestBounds.left + closestBounds.width / 2;

        return Math.abs(slideCenter - containerCenter) <
          Math.abs(closestCenter - containerCenter)
          ? index
          : closestIndex;
      }, 0);
    }

    setActiveDot(currentIndex);
  }, 100);
});

setInterval(() => {
  goToSlide(currentIndex + 1);
}, 4000);

const images = [
  "images/img1.jpg",
  "images/img2.jpg",
  "images/img3.jpg"
];

let index = 0;
const slider = document.getElementById("slider");

/* SHOW IMAGE */
function showImage() {
  slider.style.opacity = 0;

  setTimeout(() => {
    slider.src = images[index];
    slider.style.opacity = 1;
  }, 200);
}

/* NEXT */
function nextSlide() {
  index = (index + 1) % images.length;
  showImage();
}

/* PREVIOUS */
function prevSlide() {
  index = (index - 1 + images.length) % images.length;
  showImage();
}

/* AUTO SLIDE */
setInterval(nextSlide, 3000);

/* STICKY HEADER */
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");

  if (window.scrollY > 50) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});
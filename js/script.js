/* =========================
   CAROUSEL (SAFE MULTI PAGE)
========================= */

const images = [
  "assets/carousel1.jpeg",
  "assets/carousel2.jpeg",
  "assets/carousel3.jpeg"
];

let currentIndex = 0;

const carouselImg = document.getElementById("carousel");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function showImage(index) {
  if (!carouselImg) return;

  carouselImg.classList.add("opacity-0");

  setTimeout(() => {
    carouselImg.src = images[index];
    carouselImg.classList.remove("opacity-0");
  }, 300);
}

function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

/* tombol carousel */
if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    nextImage();
    resetAutoSlide();
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    prevImage();
    resetAutoSlide();
  });
}

/* auto slide */
let autoSlide;
if (carouselImg) {
  autoSlide = setInterval(nextImage, 4000);
}

function resetAutoSlide() {
  if (!carouselImg) return;
  clearInterval(autoSlide);
  autoSlide = setInterval(nextImage, 4000);
}

/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealItems = document.querySelectorAll(
  ".reveal-left, .reveal-right, .reveal-bottom"
);

if (revealItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.remove(
              "opacity-0",
              "translate-y-10",
              "translate-x-10"
            );

            entry.target.classList.add(
              "opacity-100",
              "translate-y-0",
              "translate-x-0"
            );
          }, index * 500);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((el) => observer.observe(el));
}

const toSecondPage = document.getElementById("toSecondPage");

if (toSecondPage) {
  toSecondPage.addEventListener("click", () => {
    window.location.href = "page2.html?playMusic=true";
  });
}

/* =========================
   MUSIC AUTO PLAY + FADE IN
========================= */

const song = document.getElementById("loveSong");

if (song) {
  const params = new URLSearchParams(window.location.search);
  const shouldPlay = params.get("playMusic");

  if (shouldPlay === "true") {
    song.volume = 0;
    song.play().catch(() => {});

    let vol = 0;
    const fadeIn = setInterval(() => {
      if (vol < 0.8) {
        vol += 0.02;
        song.volume = vol;
      } else {
        clearInterval(fadeIn);
      }
    }, 200);
  }
}

const waBtn = document.getElementById("waButton");

if (waBtn && song) {
  waBtn.addEventListener("click", () => {
    song.pause();
    song.currentTime = 0;
  });
}

/* =========================
   PHOTO FADE GRID (PAGE 2)
========================= */

/* =========================
   PHOTO GRID – SAME AS CAROUSEL
========================= */

const photoSets = {
  photo1: ["assets/p2-1.jpeg", "assets/p2-4.jpeg", "assets/foto1.jpeg", "assets/p2-7.jpeg"],
  photo2: ["assets/p2-2.jpeg", "assets/p2-5.jpeg", "assets/foto2.jpeg", "assets/p2-8.jpeg"],
  photo3: ["assets/p2-3.jpeg", "assets/p2-6.jpeg", "assets/carousel3.jpeg", "assets/foto7.jpeg"]
};

function initPhotoCarousel(imgId, images, interval = 4000) {
  const img = document.getElementById(imgId);
  if (!img) return;

  let index = 0;

  setInterval(() => {
    img.classList.add("opacity-0");

    setTimeout(() => {
      index = (index + 1) % images.length;
      img.src = images[index];
      img.classList.remove("opacity-0");
    }, 300);
  }, interval);
}

initPhotoCarousel("photo1", photoSets.photo1, 2200);
initPhotoCarousel("photo2", photoSets.photo2, 2700);
initPhotoCarousel("photo3", photoSets.photo3, 3000);




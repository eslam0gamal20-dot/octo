/* ================= TESTIMONIAL SLIDER ================= */
const slides = document.querySelectorAll(".testimonial-slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentSlide = 0;

function showSlide(index){
  slides.forEach(slide => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

if(nextBtn && prevBtn){
  nextBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  });

  prevBtn.addEventListener("click", () => {
    currentSlide =
      (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  });
}

/* auto play */
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 4000);

/* ================= MOBILE MENU ================= */
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if(menuToggle){
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    // اختياري: إضافة كلاس للزرار نفسه لو عايز تعمل حركة الـ X
    menuToggle.classList.toggle("active");
  });
}








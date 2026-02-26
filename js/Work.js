// Simple scroll animation
const phones = document.querySelectorAll('.phone');

window.addEventListener('scroll', () => {
    phones.forEach(p => {
        const rect = p.getBoundingClientRect().top;
        if(rect < window.innerHeight - 100){
            p.style.transform = "translateY(0)";
            p.style.opacity = "1";
        }
    });
});

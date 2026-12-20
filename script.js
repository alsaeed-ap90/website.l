const cards = document.querySelectorAll(".service-card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.15 });

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(35px)";
    card.style.transition = "all .7s ease";
    observer.observe(card);
});
// زر واتساب عائم
const whatsapp = document.createElement("a");

whatsapp.href = "https://wa.me/01068501058";
whatsapp.target = "_blank";
whatsapp.className = "whatsapp-float";
whatsapp.textContent = "واتساب";

document.body.appendChild(whatsapp);
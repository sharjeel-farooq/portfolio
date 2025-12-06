const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.2 }
);

document.querySelectorAll("[data-animate]").forEach(el => observer.observe(el));

const toTop = document.querySelector(".to-top");
const toggleToTop = () => {
    if (!toTop) {
        return;
    }
    if (window.scrollY > 320) {
        toTop.classList.add("visible");
    } else {
        toTop.classList.remove("visible");
    }
};

window.addEventListener("scroll", toggleToTop);
toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

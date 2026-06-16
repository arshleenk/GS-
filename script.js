// Smooth scroll buttons
const viewBtn = document.getElementById("view-chairs");
const heroContact = document.getElementById("hero-contact");
const navCta = document.getElementById("nav-cta");
const collectionSection = document.getElementById("collection");
const contactSection = document.getElementById("contact");

function smoothScrollTo(el) {
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

if (viewBtn) {
  viewBtn.addEventListener("click", () => smoothScrollTo(collectionSection));
}
if (heroContact) {
  heroContact.addEventListener("click", () => smoothScrollTo(contactSection));
}
if (navCta) {
  navCta.addEventListener("click", () => smoothScrollTo(contactSection));
}

// Fake add‑to‑cart interaction
document.querySelectorAll(".buy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.textContent = "Added ✓";
    btn.classList.add("added");
    setTimeout(() => {
      btn.textContent = "Add to Cart";
      btn.classList.remove("added");
    }, 1600);
  });
});

// Contact form success message (no real backend)
const contactForm = document.getElementById("contact-form");
const successMsg = document.getElementById("form-success");

if (contactForm) {
  
    if (successMsg) {
      successMsg.style.opacity = "1";
      successMsg.style.transform = "translateY(0)";
      setTimeout(() => {
        successMsg.style.opacity = "0";
        successMsg.style.transform = "translateY(4px)";
      }, 3500);
    }
    contactForm.reset();
  ;
}
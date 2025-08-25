// Mobile nav
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  if (open) document.body.style.overflow = "hidden";
  else document.body.style.overflow = "";
});

// Active link on scroll + reveal animations
const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav-link");
const reveals = document.querySelectorAll(".reveal-up");

const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.08 }
);
revealAll();
function revealAll(){ reveals.forEach(el => obs.observe(el)); }

// Highlight current section in nav
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute("id");
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
    });
  },
  { threshold: 0.5 }
);
sections.forEach((s) => spy.observe(s));

// Smooth scroll offset fix for sticky header
const header = document.querySelector(".site-header");
function scrollToHash(e){
  if (!e.target.matches('a[href^="#"]')) return;
  const targetId = e.target.getAttribute("href");
  if (targetId.length < 2) return;
  const el = document.querySelector(targetId);
  if (!el) return;
  e.preventDefault();
  const y = el.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight || 0) - 10;
  window.scrollTo({ top: y, behavior: "smooth" });
  if (navLinks.classList.contains("open")) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
}
document.addEventListener("click", scrollToHash);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Simple contact validation (front-end only)
const form = document.getElementById("contactForm");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get("name").trim();
  const email = data.get("email").trim();
  const message = data.get("message").trim();

  clearErrors();
  let valid = true;

  if (name.length < 2){ setErr("name","Please enter your full name."); valid = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ setErr("email","Enter a valid email address."); valid = false; }
  if (message.length < 10){ setErr("message","Message should be at least 10 characters."); valid = false; }

  if (!valid) return;

  // Demo success (replace with your backend or service like Formspree)
  alert("Thanks! Your message has been sent.");
  form.reset();
});

function setErr(field, msg){
  const el = document.querySelector(`.error[data-for="${field}"]`);
  el.textContent = msg;
}
function clearErrors(){ document.querySelectorAll(".error").forEach(e => e.textContent = ""); }

// =========================
// Mobile menu toggle
// =========================
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });

    // Close menu when clicking a link (on mobile)
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
        });
    });
}

// =========================
// Smooth scroll for internal links
// =========================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// =========================
// Dynamic year in footer
// =========================
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// =========================
// Email Copy Button
// =========================
const copyBtn = document.getElementById("copyEmail");
const emailText = document.getElementById("emailText");

if (copyBtn && emailText) {
    copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(emailText.textContent.trim());
        copyBtn.innerHTML = "<i class='fa-solid fa-check'></i>";
        setTimeout(() => {
            copyBtn.innerHTML = "<i class='fa-solid fa-copy'></i>";
        }, 1500);
    });
}

// =========================
// Card click + ripple effect
// =========================
document.querySelectorAll(".animate-card").forEach((card) => {
    card.classList.add("ripple");

    card.addEventListener("click", function (e) {
        // pop glow
        card.classList.add("click-animate");
        setTimeout(() => card.classList.remove("click-animate"), 400);

        // ripple
        const rect = card.getBoundingClientRect();
        const rippleX = e.clientX - rect.left;
        const rippleY = e.clientY - rect.top;

        card.style.setProperty("--ripple-x", rippleX + "px");
        card.style.setProperty("--ripple-y", rippleY + "px");

        card.classList.add("animate");
        setTimeout(() => card.classList.remove("animate"), 600);
    });
});

// =========================
// Flip project cards on click (also works on mobile tap)
// =========================
document.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", () => {
        card.classList.toggle("flip");
    });
});

// =========================
// ✅ EmailJS init
// =========================
if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: "lCexEzL1ozGgGsZtD", // 🔑 तुझा public key
    });
} else {
    console.warn("EmailJS not loaded. Check CDN script in index.html");
}

// =========================
// ✅ Contact form – REAL email sending using EmailJS
// =========================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = this.name.value.trim();
        const email = this.email.value.trim();
        const message = this.message.value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = "Please fill all fields ❌";
            formStatus.style.color = "#f97373";
            return;
        }

        // UI message – sending...
        formStatus.textContent = "Sending your message...";
        formStatus.style.color = "#facc15";

        // ✅ EmailJS ला form पाठवतो
        emailjs
            .sendForm("service_tegv6xw", "template_v3vwnkv", this)
            .then(() => {
                formStatus.textContent = "Message sent successfully ✅";
                formStatus.style.color = "#4ade80";
                this.reset();
            })
            .catch((error) => {
                console.error("EmailJS error:", error);
                formStatus.textContent = "Failed to send. Please try again ❌";
                formStatus.style.color = "#f97373";
            });
    });
}

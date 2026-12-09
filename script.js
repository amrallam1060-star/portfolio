document.addEventListener("DOMContentLoaded", () => {
    /* ---------- Footer year ---------- */
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    /* ---------- Mobile menu ---------- */
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("nav");
    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            const open = nav.classList.toggle("open");
            toggle.setAttribute("aria-expanded", String(open));
            toggle.firstElementChild.textContent = open ? "✕" : "☰";
        });
    }

    /* ---------- Contact form ---------- */
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");
    if (!form) return;

    const EMAIL_TO = "moh.allam78@gmail.com";
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function show(msg, type) {
        feedback.textContent = msg;
        feedback.className = "feedback-msg " + type;
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = form.formName.value.trim();
        const email = form.formEmail.value.trim();
        const subject = form.formSubject.value.trim();
        const message = form.formMessage.value.trim();

        if (!name || !email || !subject || !message) {
            show("Please fill in all fields before sending.", "error");
            return;
        }
        if (!emailRe.test(email)) {
            show("Please enter a valid email address.", "error");
            form.formEmail.focus();
            return;
        }

        // Opens the visitor's email app with everything filled in.
        const body = `${message}\n\n— ${name} (${email})`;
        window.location.href =
            `mailto:${EMAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        show("Opening your email app. Press Send there to deliver the message.", "ok");
        form.reset();
    });
});

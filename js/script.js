document.addEventListener("DOMContentLoaded", function () {

    welcomeMessage();
    typingEffect();
    scrollAnimation();
    activeNavbar();
    formValidation();

});


/* =========================
   1. Welcome Message
========================= */
function welcomeMessage() {
    let name = prompt("Welcome to Ahmad Asmuri Portfolio! What is your name?");

    if (name == null || name.trim() === "") {
        name = "Guest";
    }

    document.getElementById("welcome-speech").innerHTML =
        `Hello, ${name}! Welcome to My Portfolio 🚀`;
}


/* =========================
   2. Typing Effect
========================= */
function typingEffect() {
    const text = "Web Developer | GIS Enthusiast | Drone Mapping";
    const element = document.getElementById("welcome-speech");

    let index = 0;

    function type() {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
            setTimeout(type, 50);
        }
    }

    element.innerHTML = "";
    type();
}


/* =========================
   3. Fade-in Animation on Scroll
========================= */
function scrollAnimation() {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-in-show");
            }
        });
    }, {
        threshold: 0.2
    });

    sections.forEach(section => {
        section.classList.add("fade-in");
        observer.observe(section);
    });
}


/* =========================
   4. Active Navbar Highlight
========================= */
function activeNavbar() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav a");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("text-blue-400");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("text-blue-400");
            }
        });
    });
}


/* =========================
   5. Form Validation + Alert
========================= */
function formValidation() {
    const form = document.querySelector("form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = form.querySelectorAll("input, textarea");
        let valid = true;

        inputs.forEach(input => {
            if (input.value.trim() === "") {
                input.style.borderColor = "red";
                valid = false;
            } else {
                input.style.borderColor = "#2563eb";
            }
        });

        if (valid) {
            alert("Message sent successfully! 🚀");
            form.reset();
        } else {
            alert("Please fill in all fields!");
        }
    });
}

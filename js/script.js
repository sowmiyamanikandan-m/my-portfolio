
// Mobile Navigation
const menu = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-links a");
const menuToggle = document.getElementById("menuToggle");


// Active Navigation on Scroll

const sections = document.querySelectorAll("section");

const navigationObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + entry.target.id) {
                    link.classList.add("active");
                }
            });
        }
    });
}, {
    threshold: 0.3
});

sections.forEach(section => {
    navigationObserver.observe(section);
});


// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    "section h2, .skill-card, .certificate-card, #education > div"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// Mobile Menu Toggle

if (menuToggle && menu) {
    menuToggle.addEventListener("click", function () {
        menu.classList.toggle("show");

        menuToggle.textContent = menu.classList.contains("show")
            ? "✕"
            : "☰";
// Contact Form Submission

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector("button");

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.textContent = "";

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                formStatus.textContent =
                    "Thank you! Your message has been sent successfully.";

                formStatus.style.color = "green";

                contactForm.reset();

            } else {

                formStatus.textContent =
                    "Unable to send your message. Please try again.";

                formStatus.style.color = "red";

            }

        } catch (error) {

            formStatus.textContent =
                "Something went wrong. Please try again.";

            formStatus.style.color = "red";

        }

        submitButton.disabled = false;
        submitButton.textContent = "Send Message";

    });

}

    });
}


// Close Menu After Clicking a Link

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        if (menu && menuToggle) {
            menu.classList.remove("show");
            menuToggle.textContent = "☰";
        }
    });
});

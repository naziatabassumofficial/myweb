/* =========================
   MOBILE MENU
========================= */

const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

menuIcon.addEventListener("click", function () {

    menuIcon.classList.toggle("active");
    navbar.classList.toggle("active");

});


/* =========================
   CLOSE MOBILE MENU
========================= */

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        menuIcon.classList.remove("active");
        navbar.classList.remove("active");

    });

});


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* =========================
   TYPING EFFECT
========================= */

const typingText =
    document.getElementById("typing-text");

const words = [
    "Web Designer",
    "Frontend Developer",
    "WordPress Designer",
    "Digital Marketer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;


function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typingText.textContent =
            currentWord.substring(
                0,
                charIndex + 1
            );

        charIndex++;

        if (charIndex === currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentWord.substring(
                0,
                charIndex - 1
            );

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex === words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(
        typeEffect,
        isDeleting ? 60 : 100
    );

}

typeEffect();


/* =========================
   SKILL PROGRESS BARS
========================= */

const skillsSection =
    document.getElementById("skills");

const progressBars =
    document.querySelectorAll(".progress-bar");


let skillsAnimated = false;


function animateSkills() {

    const sectionPosition =
        skillsSection.getBoundingClientRect().top;

    const screenPosition =
        window.innerHeight * 0.8;


    if (
        sectionPosition < screenPosition &&
        !skillsAnimated
    ) {

        progressBars.forEach(function (bar) {

            const width =
                bar.getAttribute("data-width");

            bar.style.width = width;

        });

        skillsAnimated = true;

    }

}


window.addEventListener(
    "scroll",
    animateSkills
);


/* =========================
   CONTACT FORM VALIDATION
========================= */

const contactForm =
    document.getElementById("contact-form");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const subject =
        document.getElementById("subject").value.trim();

    const message =
        document.getElementById("message").value.trim();


    const nameError =
        document.getElementById("name-error");

    const emailError =
        document.getElementById("email-error");

    const subjectError =
        document.getElementById("subject-error");

    const messageError =
        document.getElementById("message-error");

    const formMessage =
        document.getElementById("form-message");


    /* Clear errors */

    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    formMessage.textContent = "";


    let valid = true;


    /* Name */

    if (name === "") {

        nameError.textContent =
            "Please enter your name.";

        valid = false;

    }


    /* Email */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (email === "") {

        emailError.textContent =
            "Please enter your email.";

        valid = false;

    } else if (!emailPattern.test(email)) {

        emailError.textContent =
            "Please enter a valid email.";

        valid = false;

    }


    /* Subject */

    if (subject === "") {

        subjectError.textContent =
            "Please enter a subject.";

        valid = false;

    }


    /* Message */

    if (message === "") {

        messageError.textContent =
            "Please enter your message.";

        valid = false;

    }


    /* Success */

    if (valid) {

        formMessage.textContent =
            "Message submitted successfully!";

        formMessage.style.color =
            "#27ae60";

        contactForm.reset();

    }

});


// Initialize EmailJS
emailjs.init({
    publicKey: "n0ok9sy8lTzEE6n74"
});


// Contact Form
document.getElementById("contact-form").addEventListener("submit", function (e) {

    e.preventDefault();

    const form = this;
    const formMessage = document.getElementById("form-message");

    formMessage.textContent = "Sending message...";

    emailjs.sendForm(
        "service_tq9mig3",
        "template_j7dtmdj",
        form
    )
    .then(function () {

        formMessage.textContent = "Message sent successfully!";

        form.reset();

    })
    .catch(function (error) {

        formMessage.textContent =
            "Failed to send message. Please try again.";

        console.error("EmailJS Error:", error);

    });

});

// =================================
// NEXA DIGITAL STUDIO
// JAVASCRIPT FUNCTIONALITY
// =================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isExpanded =
        navLinks.classList.contains("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isExpanded)
    );

    menuToggle.textContent =
        isExpanded ? "✕" : "☰";

});


// Close menu after clicking a navigation link

const navigationItems =
    document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// 2. AUTOMATIC COPYRIGHT YEAR

const yearElement =
    document.getElementById("currentYear");

yearElement.textContent =
    new Date().getFullYear();


// 3. CONTACT FORM VALIDATION

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");


contactForm.addEventListener("submit", function (event) {

    // Prevent default form submission
    event.preventDefault();

    // Get form values
    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const subject =
        document.getElementById("subject").value.trim();

    const message =
        document.getElementById("message").value.trim();


    // Email format validation
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // Clear previous message
    formMessage.textContent = "";

    formMessage.classList.remove("error");


    // Validate name
    if (name.length < 2) {

        showMessage(
            "Please enter a valid name.",
            true
        );

        return;

    }


    // Validate email
    if (!emailPattern.test(email)) {

        showMessage(
            "Please enter a valid email address.",
            true
        );

        return;

    }


    // Validate subject
    if (subject.length < 2) {

        showMessage(
            "Please enter a valid subject.",
            true
        );

        return;

    }


    // Validate message
    if (message.length < 10) {

        showMessage(
            "Your message must contain at least 10 characters.",
            true
        );

        return;

    }


    // Successful front-end validation
    showMessage(
        "Thank you, " + name +
        "! Your form has been validated successfully. " +
        "This demo does not send messages to a server.",
        false
    );


    // Reset form after validation
    contactForm.reset();

});


// 4. DISPLAY FORM FEEDBACK

function showMessage(message, isError) {

    formMessage.textContent = message;

    if (isError) {

        formMessage.classList.add("error");

    } else {

        formMessage.classList.remove("error");

    }

}

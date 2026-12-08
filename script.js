
/* =========================================
   1. SELECT HTML ELEMENTS
   ========================================= */

// Get the elements that JavaScript needs to control.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const backToTop = document.getElementById("backToTop");
const currentYear = document.getElementById("currentYear");


/* =========================================
   2. MOBILE NAVIGATION
   ========================================= */

// Open or close the navigation menu on mobile screens.
menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu after clicking a navigation link.
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


/* =========================================
   3. DARK AND LIGHT MODE
   ========================================= */

// Check whether a theme preference was saved previously.
const savedTheme = localStorage.getItem("websiteTheme");

// Apply the saved dark theme when available.
if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeIcon.textContent = "☀";
}

// Switch between dark and light themes when clicked.
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");

    if (isDark) {
        themeIcon.textContent = "☀";
        localStorage.setItem("websiteTheme", "dark");
    } else {
        themeIcon.textContent = "☾";
        localStorage.setItem("websiteTheme", "light");
    }
});


/* =========================================
   4. JOURNEY SEARCH AND YEAR FILTER
   ========================================= */

// Get the search box, year filter, and journey cards.
const journeySearch = document.getElementById("journeySearch");
const yearFilter = document.getElementById("yearFilter");
const journeyCards = document.querySelectorAll(".journey-card");
const noResults = document.getElementById("noResults");

// Filter the journey cards based on the search and selected year.
function filterJourney() {
    const searchText = journeySearch.value.toLowerCase().trim();
    const selectedYear = yearFilter.value;

    let visibleCount = 0;

    journeyCards.forEach(function (card) {
        const cardText = card.textContent.toLowerCase();
        const cardYear = card.dataset.year;

        const matchesSearch = cardText.includes(searchText);
        const matchesYear =
            selectedYear === "all" || cardYear === selectedYear;

        // Show the card only when both conditions are satisfied.
        if (matchesSearch && matchesYear) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    // Show a message when no cards match the search.
    noResults.hidden = visibleCount !== 0;
}

// Run the filter whenever the visitor types or changes the year.
journeySearch.addEventListener("input", filterJourney);
yearFilter.addEventListener("change", filterJourney);


/* =========================================
   5. SCROLL REVEAL ANIMATIONS
   ========================================= */

// Find all elements that should animate into view.
const revealElements = document.querySelectorAll(".reveal");

// Use IntersectionObserver to detect when an element enters the screen.
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");

                    // Stop observing after the animation has happened.
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    // Show all elements if the browser does not support the observer.
    revealElements.forEach(function (element) {
        element.classList.add("show");
    });
}


/* =========================================
   6. BACK TO TOP BUTTON
   ========================================= */

// Display the button after the visitor scrolls down.
window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
});

// Return to the top when the button is clicked.
backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* =========================================
   7. CONTACT FORM
   ========================================= */

// Get the contact form and its message.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

// Prepare an email using the visitor's information.
contactForm.addEventListener("submit", function (event) {
    // Prevent the browser from submitting the form normally.
    event.preventDefault();

    const visitorName = document.getElementById("visitorName").value.trim();
    const visitorEmail = document.getElementById("visitorEmail").value.trim();
    const visitorMessage = document.getElementById("visitorMessage").value.trim();

    // Make sure all fields contain information.
    if (!visitorName || !visitorEmail || !visitorMessage) {
        formNote.textContent = "Please complete all fields before sending.";
        return;
    }

    // Prepare the email subject and message.
    const subject = encodeURIComponent("Website Message from " + visitorName);

    const body = encodeURIComponent(
        "Name: " + visitorName +
        "\nEmail: " + visitorEmail +
        "\n\nMessage:\n" + visitorMessage
    );

    // Open the visitor's email application with the message prepared.
    const emailLink =
        "mailto:contact.jeffgutierrez@gmail.com" +
        "?subject=" + subject +
        "&body=" + body;

    window.location.href = emailLink;

    formNote.textContent =
        "Your email application should open with your message prepared.";
});


/* =========================================
   8. AUTOMATIC FOOTER YEAR
   ========================================= */

// Display the current year automatically in the footer.
currentYear.textContent = new Date().getFullYear();

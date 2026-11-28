
// Contact Form
document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("message").innerHTML =
        "Thank you! Your message has been submitted.";

    this.reset();
});

// Navbar Auto Close on Mobile
document.querySelectorAll(".navbar-nav .nav-link")
.forEach(function(link) {

    link.addEventListener("click", function() {
        const menu = document.getElementById("menu");

        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });

});

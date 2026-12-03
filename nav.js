
/* ================================
   THE WELDING WAY - NAVIGATION
================================ */

document.addEventListener("DOMContentLoaded", function () {
    const nav = document.querySelector("nav[data-collapsible]");

    if (!nav) {
        return;
    }

    const menu = nav.querySelector("ul");

    if (!menu) {
        return;
    }

    // Create the mobile menu button.
    const menuButton = document.createElement("button");

    menuButton.type = "button";
    menuButton.className = "menu-toggle";
    menuButton.textContent = "☰ Menu";
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-controls", "main-navigation");

    menu.id = "main-navigation";

    // Add the button to the navigation.
    nav.insertBefore(menuButton, menu);

    // Open and close the mobile menu.
    menuButton.addEventListener("click", function () {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menu.classList.toggle("is-open", !isOpen);

        menuButton.textContent = isOpen ? "☰ Menu" : "✕ Close";
    });

    // Close the menu after a navigation link is selected.
    menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            menuButton.setAttribute("aria-expanded", "false");
            menu.classList.remove("is-open");
            menuButton.textContent = "☰ Menu";
        });
    });

    // Reset the menu when the screen becomes larger.
    window.addEventListener("resize", function () {
        if (window.innerWidth > 650) {
            menuButton.setAttribute("aria-expanded", "false");
            menu.classList.remove("is-open");
            menuButton.textContent = "☰ Menu";
        }
    });
});

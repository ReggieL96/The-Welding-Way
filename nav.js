
(function () {
    "use strict";

    const nav = document.querySelector(
        'nav[aria-label="Main navigation"]'
    );

    if (!nav) return;

    const menu = nav.querySelector("ul");

    if (!menu) return;

    // Create the mobile menu button
    const toggle = document.createElement("button");

    toggle.type = "button";
    toggle.className = "nav-toggle";
    toggle.setAttribute("aria-controls", "primary-menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Menu";

    menu.id = "primary-menu";

    nav.insertBefore(toggle, menu);

    document.documentElement.classList.add("js-enabled");

    // Open and close the menu
    toggle.addEventListener("click", function () {
        const expanded =
            toggle.getAttribute("aria-expanded") === "true";

        toggle.setAttribute(
            "aria-expanded",
            String(!expanded)
        );

        menu.classList.toggle("is-open", !expanded);

        toggle.textContent = expanded
            ? "Menu"
            : "Close menu";
    });

    // Close the menu after selecting a link
    menu.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
            toggle.setAttribute("aria-expanded", "false");
            menu.classList.remove("is-open");
            toggle.textContent = "Menu";
        }
    });

    // Reset the menu when returning to desktop width
    window.addEventListener("resize", function () {
        if (window.matchMedia("(min-width: 601px)").matches) {
            toggle.setAttribute("aria-expanded", "false");
            menu.classList.remove("is-open");
            toggle.textContent = "Menu";
        }
    });
}());

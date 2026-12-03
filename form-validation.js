
/* ================================
   THE WELDING WAY - FORM VALIDATION
================================ */

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contact-form");

    if (!form) {
        return;
    }

    const errorSummary = document.getElementById("form-errors");
    const errorList = document.getElementById("error-list");
    const formStatus = document.getElementById("form-status");

    const fields = [
        {
            id: "full-name",
            label: "Full name",
            errorId: "full-name-error"
        },
        {
            id: "email",
            label: "Email address",
            errorId: "email-error"
        },
        {
            id: "subject",
            label: "Subject",
            errorId: "subject-error"
        },
        {
            id: "message",
            label: "Message",
            errorId: "message-error"
        }
    ];

    function validateField(field) {
        const input = document.getElementById(field.id);
        const error = document.getElementById(field.errorId);

        if (!input || !error) {
            return null;
        }

        let message = "";
        const value = input.value.trim();

        if (value === "") {
            message = field.label + " is required.";
        } else if (
            field.id === "email" &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ) {
            message = "Please enter a valid email address.";
        } else if (
            field.id === "full-name" &&
            value.length < 2
        ) {
            message = "Please enter a name with at least 2 characters.";
        } else if (
            field.id === "message" &&
            value.length < 10
        ) {
            message = "Your message must contain at least 10 characters.";
        }

        error.textContent = message;

        if (message) {
            input.setAttribute("aria-invalid", "true");
            return field.label + ": " + message;
        }

        input.removeAttribute("aria-invalid");
        return null;
    }

    // Validate individual fields when the user leaves them.
    fields.forEach(function (field) {
        const input = document.getElementById(field.id);

        if (input) {
            input.addEventListener("blur", function () {
                validateField(field);
            });

            input.addEventListener("input", function () {
                if (input.getAttribute("aria-invalid") === "true") {
                    validateField(field);
                }
            });
        }
    });

    // Validate the complete form when submitted.
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        errorList.innerHTML = "";
        formStatus.textContent = "";

        const errors = [];

        fields.forEach(function (field) {
            const error = validateField(field);

            if (error) {
                errors.push(error);
            }
        });

        if (errors.length > 0) {
            errors.forEach(function (message) {
                const listItem = document.createElement("li");
                listItem.textContent = message;
                errorList.appendChild(listItem);
            });

            errorSummary.hidden = false;
            errorSummary.focus();

            formStatus.textContent =
                "Please fix the errors before continuing.";

            return;
        }

        errorSummary.hidden = true;

        formStatus.textContent =
            "Your form passed validation! This is a demonstration only; no message was sent.";

        form.reset();

        fields.forEach(function (field) {
            const input = document.getElementById(field.id);
            const error = document.getElementById(field.errorId);

            if (input) {
                input.removeAttribute("aria-invalid");
            }

            if (error) {
                error.textContent = "";
            }
        });
    });
});
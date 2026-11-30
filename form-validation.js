
(function () {
    "use strict";

    const form = document.querySelector("#contact-form");

    if (!form) return;

    const fields = [
        {
            id: "full-name",
            label: "Full name",
            validate: value =>
                value.trim().length >= 2 ||
                "Enter your name (at least 2 characters)."
        },
        {
            id: "email",
            label: "Email address",
            validate: value =>
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ||
                "Enter a valid email address."
        },
        {
            id: "subject",
            label: "Subject",
            validate: value =>
                value.trim().length > 0 ||
                "Enter a subject."
        },
        {
            id: "message",
            label: "Message",
            validate: value =>
                value.trim().length >= 10 ||
                "Enter a message of at least 10 characters."
        }
    ];

    const summary = document.querySelector("#form-errors");
    const errorList = document.querySelector("#error-list");
    const status = document.querySelector("#form-status");

    // Remove an error from a field
    function clearError(field) {
        const input = document.getElementById(field.id);
        const error = document.getElementById(field.id + "-error");

        input.removeAttribute("aria-invalid");

        const describedBy = (
            input.getAttribute("aria-describedby") || ""
        ).split(/\s+/).filter(id =>
            id && id !== field.id + "-error"
        );

        if (describedBy.length) {
            input.setAttribute(
                "aria-describedby",
                describedBy.join(" ")
            );
        } else {
            input.removeAttribute("aria-describedby");
        }

        error.textContent = "";
    }

    // Display an error beside the field
    function setError(field, message) {
        const input = document.getElementById(field.id);
        const error = document.getElementById(field.id + "-error");

        input.setAttribute("aria-invalid", "true");

        const describedBy = (
            input.getAttribute("aria-describedby") || ""
        ).split(/\s+/).filter(Boolean);

        if (!describedBy.includes(field.id + "-error")) {
            describedBy.push(field.id + "-error");
        }

        input.setAttribute(
            "aria-describedby",
            describedBy.join(" ")
        );

        error.textContent = message;
    }

    // Clear errors automatically when a field is corrected
    fields.forEach(field => {
        const input = document.getElementById(field.id);

        input.addEventListener("input", function () {
            const result = field.validate(input.value);

            if (result === true) {
                clearError(field);
            }
        });
    });

    // Validate the form when submitted
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        errorList.replaceChildren();
        status.textContent = "";

        let invalidCount = 0;

        fields.forEach(field => {
            const input = document.getElementById(field.id);
            const result = field.validate(input.value);

            if (result === true) {
                clearError(field);
                return;
            }

            invalidCount++;
            setError(field, result);

            // Add a link to each invalid field in the summary
            const item = document.createElement("li");
            const link = document.createElement("a");

            link.href = "#" + field.id;
            link.textContent = field.label + ": " + result;

            item.appendChild(link);
            errorList.appendChild(item);
        });

        if (invalidCount > 0) {
            summary.hidden = false;
            summary.focus();
            return;
        }

        summary.hidden = true;

        status.textContent =
            "Your entries passed the form checks. " +
            "This demonstration does not send or store your message.";

        form.reset();
    });
}());

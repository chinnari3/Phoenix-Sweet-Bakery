const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (form) {
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const button = form.querySelector('button[type="submit"]');

        const data = {
            name: form.querySelector('[name="name"]').value,
            email: form.querySelector('[name="email"]').value,
            phone: form.querySelector('[name="phone"]')?.value || "",
            message: form.querySelector('[name="message"]')?.value || "",
            source_page: "contact",
            website: form.querySelector('[name="website"]')?.value || ""
        };

        button.disabled = true;
        button.textContent = "Sending...";

        try {
            const response = await fetch("/api/leads", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.status === 201) {
              formMessage.style.color = "green";
              formMessage.textContent = "Thanks, we will contact you soon";
              form.reset();
            } else if (response.status === 400) {
              formMessage.style.color = "red";
              formMessage.textContent = result.error || "Please check your input.";
            } else {
                throw new Error("Server error");
            }

        } catch (error) {
          formMessage.style.color = "red";
          formMessage.textContent = "Something went wrong, please try again";
        } finally {
            button.disabled = false;
            button.textContent = "Submit";
        }
    });
}

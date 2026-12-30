console.log("NEW SCRIPT LOADED");
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  if (!form) {
    console.log("Contact form not found");
    return;
  }

  /*form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = Object.fromEntries(
      new FormData(form).entries()
    );

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Submission failed");
      }

      alert("Your details submitted successfully!");

      form.reset();

    } catch (error) {
      console.error("Contact form error:", error);
      alert(error.message || "Something went wrong. Please try again.");
    }
  });*/
});
/* Start Bootstrap - Modern Business v5.0.7 (https://startbootstrap.com/template-overviews/modern-business)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-modern-business/blob/master/LICENSE)
*/
// This file is intentionally blank
// Use this file to add JavaScript to your project

  const form = document.querySelector("#fundraising-form");
    const submitButton = document.querySelector("#submit-button");
    const formStatus = document.querySelector("#form-status");
    const dateInput = document.querySelector("#event-date");
    const navigationButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#primary-navigation");
    let isSubmitting = false;

    function localDateAfterDays(days) {
      const date = new Date();
      date.setHours(12, 0, 0, 0);
      date.setDate(date.getDate() + days);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    }

    function updateDateMinimum() {
      dateInput.min = localDateAfterDays(14);
    }

    updateDateMinimum();

    function validateField(field) {
      const error = document.querySelector(`#${field.name}-error`);
      let message = "";
      const value = field.type === "checkbox" ? field.checked : field.value.trim();

      if (field.required && !value) {
        message = field.type === "checkbox" ? "Please acknowledge this requirement." : "This field is required.";
      } else if (field.name === "eventDate" && field.value < dateInput.min) {
        message = "Choose a date at least two weeks from today.";
      } else if (field.name === "attendees" && (!/^[1-9]\d*$/.test(field.value) || !Number.isSafeInteger(Number(field.value)))) {
        message = "Enter a positive whole number of attendees.";
      } else if (field.name === "email" && !field.validity.valid) {
        message = "Enter a valid email address.";
      } else if (field.name === "phone") {
        const digitCount = (field.value.match(/\d/g) || []).length;
        if (!/^\+?[\d\s().-]+$/.test(field.value) || digitCount < 7 || digitCount > 15) {
          message = "Enter a valid phone number with 7 to 15 digits.";
        }
      }

      field.setAttribute("aria-invalid", String(Boolean(message)));
      error.textContent = message;
      return !message;
    }

    function validateForm() {
      updateDateMinimum();
      const fields = [...form.querySelectorAll("[data-validate]")];
      const results = fields.map(validateField);
      const firstInvalid = fields[results.indexOf(false)];
      if (firstInvalid) firstInvalid.focus();
      return results.every(Boolean);
    }

    form.querySelectorAll("[data-validate]").forEach((field) => {
      const eventName = field.type === "checkbox" || field.type === "date" ? "change" : "input";
      field.addEventListener(eventName, () => {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
        formStatus.textContent = "";
      });
      field.addEventListener("blur", () => {
        if (field.value || field.type === "checkbox") validateField(field);
      });
    });

    class SubmissionUnavailableError extends Error {}

    async function submitFundraisingRequest(_request) {
      // Connect an email service or API here before enabling real submissions.
      throw new SubmissionUnavailableError("No fundraising submission service is configured.");
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (isSubmitting || !validateForm()) return;

      isSubmitting = true;
      submitButton.disabled = true;
      submitButton.textContent = "Submitting…";
      formStatus.textContent = "";

      try {
        const request = Object.fromEntries(new FormData(form).entries());
        await submitFundraisingRequest(request);
        formStatus.textContent = "Thanks for your fundraising request! Our team will review your application and reach out regarding next steps. We look forward to fundraising with you!";
        formStatus.setAttribute("role", "status");
        form.reset();
        updateDateMinimum();
      } catch (error) {
        formStatus.setAttribute("role", "alert");
        if (error instanceof SubmissionUnavailableError) {
          formStatus.textContent = "Your request has not been sent. This demonstration form is not connected to a submission service yet. Your information is still here.";
        } else {
          console.error("Fundraising request submission failed.", error);
          formStatus.textContent = "We couldn’t send your request because of a technical issue. Your information is still here.";
        }
      } finally {
        isSubmitting = false;
        submitButton.disabled = false;
        submitButton.textContent = "Submit Fundraising Request";
      }
    });

    navigationButton.addEventListener("click", () => {
      const isExpanded = navigationButton.getAttribute("aria-expanded") === "true";
      navigationButton.setAttribute("aria-expanded", String(!isExpanded));
      navigation.classList.toggle("is-open", !isExpanded);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        navigationButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navigation.classList.contains("is-open")) {
        navigationButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
        navigationButton.focus();
      }
    });
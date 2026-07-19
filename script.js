// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  });
}

// Live date and time on Home page
const dateTime = document.getElementById("dateTime");

function updateTime() {
  if (dateTime) {
    dateTime.textContent = new Date().toLocaleString();
  }
}

updateTime();
setInterval(updateTime, 1000);

// Contact form validation
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const subjectError = document.getElementById("subjectError");
    const messageError = document.getElementById("messageError");
    const formSuccess = document.getElementById("formSuccess");

    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    formSuccess.textContent = "";

    let valid = true;

    if (name.value.trim() === "") {
      nameError.textContent = "Name is required.";
      valid = false;
    }

    if (email.value.trim() === "") {
      emailError.textContent = "Email is required.";
      valid = false;
    } else if (!email.value.includes("@")) {
      emailError.textContent = "Enter a valid email.";
      valid = false;
    }

    if (subject.value.trim() === "") {
      subjectError.textContent = "Subject is required.";
      valid = false;
    }

    if (message.value.trim().length < 10) {
      messageError.textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    if (valid) {
      formSuccess.textContent = "Form submitted successfully!";
      form.reset();
    }
  });
}
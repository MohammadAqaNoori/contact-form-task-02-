// Handle form submission with validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let isValid = true;

  // Clear previous errors
  document.querySelectorAll(".error").forEach(el => el.textContent = "");

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  // Name validation
  if (name.value.trim() === "") {
    setError(name, "Full name is required");
    isValid = false;
  }

  // Email validation
  if (email.value.trim() === "") {
    setError(email, "Email is required");
    isValid = false;
  } else if (!emailPattern.test(email.value.trim())) {
    setError(email, "Enter a valid email");
    isValid = false;
  }

  // Subject validation
  if (subject.value.trim() === "") {
    setError(subject, "Subject is required");
    isValid = false;
  }

  // Message validation
  if (message.value.trim() === "") {
    setError(message, "Message cannot be empty");
    isValid = false;
  }

  // If valid → Redirect to success page
  if (isValid) {
    window.location.href = "success.html";
  }
});

// Function to set error + shake input
function setError(element, message) {
  element.nextElementSibling.textContent = message;
  element.classList.add("input-error");

  // Remove shake class after animation completes
  setTimeout(() => {
    element.classList.remove("input-error");
  }, 400);
}

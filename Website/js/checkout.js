// Complete JS By Abdul Ghaffar
// JavaScript for form validation with Toastify for animated alerts By Ghaffar Hussain 
(function () {
  "use strict";

  // Function to show animated alerts using Toastify
  // function showToast(message, type) {
  //   Toastify({
  //     text: message,
  //     duration: 5000,
  //     close: true,
  //     gravity: "top",
  //     position: "right",
  //     backgroundColor: type === "success" ? "#28a745" : "#dc3545",
  //     stopOnFocus: true,
  //   }).showToast();
  // }

  // Fetch all forms requiring validation
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", function (event) {
      let isValid = true;

      // Username validation (mandatory field)
      const usernameInput = form.querySelector("#username");
      if (usernameInput) {
        if (!usernameInput.value.trim()) {
          isValid = false;
          usernameInput.classList.add("is-invalid");
          // showToast("Username is required and cannot be empty!", "danger");
        } else {
          usernameInput.classList.remove("is-invalid");
        }
      }

    
      // Name validation (minimum 5 characters, only letters and spaces)
      const nameInput = form.querySelector("#firstName");
      if (nameInput) {
        const nameRegex = /^[A-Za-z ]{5,}$/;
        if (!nameInput.value || !nameRegex.test(nameInput.value)) {
          isValid = false;
          nameInput.classList.add("is-invalid");
          // showToast("Name must contain at least 5 characters and only letters!", "danger");
        } else {
          nameInput.classList.remove("is-invalid");
        }
      }

      // Phone number validation (exactly 12 digits, numeric only, no 6 consecutive identical digits)
      const phoneInput = form.querySelector("#lastName");
      if (phoneInput) {
        const phoneRegex = /^\d{12}$/;
        const consecutiveSixRegex = /(\d)\1{5}/;
        if (!phoneInput.value || !phoneRegex.test(phoneInput.value)) {
          isValid = false;
          phoneInput.classList.add("is-invalid");
          // showToast("Phone number must be exactly 11 digits!", "danger");
        } else if (consecutiveSixRegex.test(phoneInput.value)) {
          isValid = false;
          phoneInput.classList.add("is-invalid");
          // showToast("Phone number cannot contain 6 consecutive identical digits!", "danger");
        } else {
          phoneInput.classList.remove("is-invalid");
        }
      }

      // Email validation (must be a valid email format and contain @)
      const emailInput = form.querySelector("#exampleInputEmail1, #email");
      if (emailInput) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value || !emailRegex.test(emailInput.value)) {
          isValid = false;
          emailInput.classList.add("is-invalid");
          // showToast("Please enter a valid email address with @!", "danger");
        } else {
          emailInput.classList.remove("is-invalid");
        }
      }

      // Address validation (mandatory field)
      const addressInput = form.querySelector("#address");
      if (addressInput) {
        if (!addressInput.value.trim()) {
          isValid = false;
          addressInput.classList.add("is-invalid");
          // showToast("Address is required and cannot be empty!", "danger");
        } else {
          addressInput.classList.remove("is-invalid");
        }
      }

      // Country validation (must select a country)
      const countryInput = form.querySelector("#country");
      if (countryInput) {
        if (!countryInput.value.trim()) {
          isValid = false;
          countryInput.classList.add("is-invalid");
          // showToast("Please select a valid country!", "danger");
        } else {
          countryInput.classList.remove("is-invalid");
        }
      }

      // State validation (must select a state)
      const stateInput = form.querySelector("#state");
      if (stateInput) {
        if (!stateInput.value.trim()) {
          isValid = false;
          stateInput.classList.add("is-invalid");
          // showToast("Please select a valid state!", "danger");
        } else {
          stateInput.classList.remove("is-invalid");
        }
      }

      // Zip code validation (mandatory field, numeric only)
      const zipInput = form.querySelector("#zip");
      if (zipInput) {
        const zipRegex = /^\d+$/;
        if (!zipInput.value.trim() || !zipRegex.test(zipInput.value)) {
          isValid = false;
          zipInput.classList.add("is-invalid");
          // showToast("Zip code must be numeric and cannot be empty!", "danger");
        } else {
          zipInput.classList.remove("is-invalid");
        }
      }

      // Password validation (strong password)
      const passwordInput = form.querySelector("#exampleInputPassword1");
      if (passwordInput) {
        const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordInput.value || !strongPasswordRegex.test(passwordInput.value)) {
          isValid = false;
          passwordInput.classList.add("is-invalid");
          // showToast("Password must be at least 8 characters long, include an uppercase letter, a number, and a special character!", "danger");
        } else {
          passwordInput.classList.remove("is-invalid");
        }
      }
      //Prevent form submission if validation fails
      if (!isValid) {
        event.preventDefault();
        event.stopPropagation();
      } else {
        //Show success message
        // showToast("Form submitted successfully!", "success");
        var token = localStorage.setItem('Token',101)
        var tk = localStorage.getItem('Token')

        if (tk == 101) {
          alert('Your Order Was Sent to Admin')
          localStorage.removeItem('wishList') 
          localStorage.removeItem('Counter') 
      }
      else {
          alert("error occured")
      }
      }
    });
  });
})();




// Sign-in Validation
document.getElementById("signInForm").addEventListener("submit", function (event) {
  event.preventDefault();

  // Clear previous errors
  document.querySelectorAll("#signInForm .error").forEach(function (element) {
      element.textContent = "";
  });

  let isValid = true;

  // Validate Email (Sign-in)
  const emailLogin = document.getElementById("emailLogin").value.trim();
  const emailLoginError = document.getElementById("emailLoginError");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailLogin) {
      isValid = false;
      emailLoginError.textContent = "Email is required.";
  } else if (!emailPattern.test(emailLogin)) {
      isValid = false;
      emailLoginError.textContent = "Invalid email format.";
  }

  // Validate Password (Sign-in)
  const passwordLogin = document.getElementById("passwordLogin").value.trim();
  const passwordLoginError = document.getElementById("passwordLoginError");
  if (!passwordLogin) {
      isValid = false;
      passwordLoginError.textContent = "Password is required.";
  } else if (passwordLogin.length < 6) {
      isValid = false;
      passwordLoginError.textContent = "Password must be at least 6 characters long.";
  }

  if (isValid) {
      alert("Sign-in form submitted successfully!");
      document.getElementById("signInForm").reset(); // Reset form after successful validation
  }
});
// Sign-up Validation
document.getElementById("signUpForm").addEventListener("submit", function (event) {
  event.preventDefault();

  // Clear previous errors
  document.querySelectorAll("#signUpForm .error").forEach(function (element) {
    element.textContent = "";
  });

  let isValid = true;

  // Define email pattern
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validate Email (Sign-up)
  const emailSignup = document.getElementById("emailSignup").value.trim();
  const emailSignupError = document.getElementById("emailSignupError");
  if (!emailSignup) {
    isValid = false;
    emailSignupError.textContent = "Email is required.";
  } else if (!emailPattern.test(emailSignup)) {
    isValid = false;
    emailSignupError.textContent = "Invalid email format.";
  }

  // Validate Password (Sign-up)
  const passwordSignup = document.getElementById("passwordSignup").value.trim();
  const passwordSignupError = document.getElementById("passwordSignupError");
  if (!passwordSignup) {
    isValid = false;
    passwordSignupError.textContent = "Password is required.";
  } else if (passwordSignup.length < 6) {
    isValid = false;
    passwordSignupError.textContent = "Password must be at least 6 characters long.";
  }

  // If validation is successful
  if (isValid) {
    alert("Sign-up form submitted successfully!");
    document.getElementById("signUpForm").reset(); // Reset form after successful validation
  }
});

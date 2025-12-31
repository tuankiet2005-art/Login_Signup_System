let mode = "login";

const forms = document.getElementById("auth");
const fullNameInput = document.getElementById("full_name");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const messageEl = document.getElementById("message");
const subtitleEl = document.getElementById("subtitle");
const submit = document.getElementById("button_submit");

const switchSignUp = document.getElementById("switch_signup");
const switchLabel = document.getElementById("switch_label");

const registerFields = document.querySelectorAll(".register-only");

// JWT: json web token

switchSignUp.addEventListener("click", () => {
  if (mode === "login") {
    // CHUYỂN SANG REGISTER
    mode = "register";
    subtitleEl.textContent = "Register";
    submit.textContent = "Sign up";
    switchLabel.textContent = "Have an account yet?";
    switchSignUp.textContent = "Log in";

    registerFields.forEach((el) => el.classList.remove("hidden"));
  } else {
    // CHUYỂN VỀ LOGIN
    mode = "login";
    subtitleEl.textContent = "Log in to continue";
    submit.textContent = "Log in";
    switchLabel.textContent = "Do not have account yet?";
    switchSignUp.textContent = "Sign up now";

    registerFields.forEach((el) => el.classList.add("hidden"));
  }

  messageEl.textContent = "";
});

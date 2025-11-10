// 🌙 THEME TOGGLE
const themeBtn = document.getElementById("theme-btn");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  themeBtn.textContent = "☀️ Light Mode";
}

themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    themeBtn.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeBtn.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

// 🔁 LOGIN/SIGNUP TOGGLE
const toSignup = document.getElementById("to-signup");
const toLogin = document.getElementById("to-login");
const loginPanel = document.getElementById("login-panel");
const signupPanel = document.getElementById("signup-panel");

toSignup.addEventListener("click", (e) => {
  e.preventDefault();
  loginPanel.classList.remove("active-panel");
  loginPanel.classList.add("hidden-panel");
  signupPanel.classList.remove("hidden-panel");
  signupPanel.classList.add("active-panel");
});

toLogin.addEventListener("click", (e) => {
  e.preventDefault();
  signupPanel.classList.remove("active-panel");
  signupPanel.classList.add("hidden-panel");
  loginPanel.classList.remove("hidden-panel");
  loginPanel.classList.add("active-panel");
});

// 🔐 GOOGLE SIGNIN SIMULATION
const googleBtns = document.querySelectorAll("#google-signin, #google-signup");
const googlePopup = document.getElementById("google-popup");
const popupClose = document.getElementById("popup-close");

googleBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    googlePopup.classList.remove("hidden");
  });
});

popupClose.addEventListener("click", () => {
  googlePopup.classList.add("hidden");
});

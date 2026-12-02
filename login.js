const goToHomepage = () => {
  window.location.href = "homepage.html";
};

const loginForm = document.getElementById("LogInForm");
loginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  goToHomepage();
}, true);

// On narrow layouts the navbar's Log In control is also the login action.
document.querySelector(".navbar-toggle")?.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopImmediatePropagation();
  goToHomepage();
}, true);

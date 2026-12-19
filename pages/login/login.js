const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");
const loginPopup = document.querySelector("#login-popup");
const registerPopup = document.querySelector("#register-popup");

const setContinueLink = (link) => {
  const courseId = new URLSearchParams(location.search).get("courseId");

  if (courseId) {
    link.href = "../booking/booking.html" + location.search;
    link.textContent = "Fortsätt till bokningen";
  } else {
    link.href = "../courses/courses.html";
    link.textContent = "Till kurserna";
  }
};

const handleLogin = (event) => {
  event.preventDefault();
  localStorage.setItem("isLoggedIn", "true");
  setContinueLink(document.querySelector("#login-continue"));
  loginPopup.showModal();
};

const handleRegister = (event) => {
  event.preventDefault();
  localStorage.setItem("isLoggedIn", "true");
  setContinueLink(document.querySelector("#register-continue"));
  registerPopup.showModal();
};

loginForm.addEventListener("submit", handleLogin);
registerForm.addEventListener("submit", handleRegister);

let course;

const initApp = async () => {
  const params = new URLSearchParams(location.search);
  const courseId = params.get("courseId");

  course = await httpGet("/courses/" + courseId);

  if (!course) {
    document.querySelector("#summary-title-value").textContent =
      "Kursen hittades inte";
    return;
  }

  document.querySelector("#summary-title-value").textContent = course.title;
  document.querySelector("#summary-number").textContent = course.number;
  document.querySelector("#summary-format").textContent = getFormatText(course);
  document.querySelector("#summary-price").textContent = course.price + " kr";

  if (localStorage.getItem("isLoggedIn") === "true") {
    document.querySelector("#login-required").hidden = true;
    document.querySelector("#booking-form-section").hidden = false;
  }

  document.querySelector("#login-link").href =
    "../login/login.html" + location.search;
  document.querySelector("#register-link").href =
    "../login/login.html" + location.search + "#create-account";

  const type = params.get("type");
  const radio = document.querySelector(
    'input[name="type"][value="' + type + '"]',
  );
  if (radio) {
    radio.checked = true;
  }

  const typeFieldset = document.querySelector("#type-fieldset");

  if (!course.offersClassroom) {
    typeFieldset.hidden = true;
    document.querySelector('input[value="distance"]').checked = true;
  }

  if (!course.offersDistance) {
    typeFieldset.hidden = true;
    document.querySelector('input[value="classroom"]').checked = true;
  }
};

const bookingForm = document.querySelector("#booking-form");
const bookingPopup = document.querySelector("#booking-popup");

const handleBooking = async (event) => {
  event.preventDefault();

  const formData = new FormData(bookingForm);
  const booking = Object.fromEntries(formData.entries());
  booking.courseId = course.id;

  const savedBooking = await httpPost("/bookings", booking);

  if (!savedBooking) {
    alert("Bokningen kunde inte sparas");
    return;
  }

  bookingForm.reset();
  bookingPopup.showModal();
};

bookingForm.addEventListener("submit", handleBooking);
document.addEventListener("DOMContentLoaded", initApp);

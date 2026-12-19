const initApp = async () => {
  const courseId = new URLSearchParams(location.search).get("courseId");
  const course = await httpGet("/courses/" + courseId);

  if (!course) {
    document.querySelector("#course-title").textContent =
      "Kursen hittades inte";
    document.querySelector("#course-rating").hidden = true;
    document.querySelector("#course-actions").hidden = true;
    document.querySelector("#content-section").hidden = true;
    return;
  }

  document.querySelector("#course-title").textContent = course.title;
  document.querySelector("#course-number").textContent = course.number;
  document.querySelector("#course-description").textContent =
    course.description;
  document.querySelector("#course-days").textContent = course.days + " dagar";
  document.querySelector("#course-price").textContent = course.price + " kr";
  document.querySelector("#course-format").textContent = getFormatText(course);
  document.querySelector("#course-dates").textContent =
    course.startDate + " till " + course.endDate;

  let imageName = "placeholder.svg";
  if (course.imageUrl) {
    imageName = course.imageUrl;
  }
  document.querySelector("#course-image").src =
    "../../assets/images/" + imageName;
  document.querySelector("#course-image").alt = course.title;

  const teacher = await httpGet("/teachers/" + course.teacherId);
  if (teacher) {
    document.querySelector("#course-teacher").textContent = teacher.name;
  } else {
    document.querySelector("#course-teacher").textContent = "Meddelas senare";
  }

  if (course.ratingCount > 0) {
    document.querySelector("#course-rating-value").textContent = course.rating;
    document.querySelector("#course-rating-count").textContent =
      course.ratingCount;
    document
      .querySelector("#course-rating-stars")
      .style.setProperty("--rating", course.rating);
  } else {
    document.querySelector("#course-rating").hidden = true;
  }

  const contentList = document.querySelector("#course-content");
  if (course.content && course.content.length > 0) {
    course.content.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      listItem.classList.add("content-item");
      contentList.appendChild(listItem);
    });
  } else {
    document.querySelector("#content-section").hidden = true;
  }

  const bookClassroom = document.querySelector("#book-classroom");
  const bookDistance = document.querySelector("#book-distance");

  bookClassroom.href =
    "../booking/booking.html?courseId=" + course.id + "&type=classroom";
  bookDistance.href =
    "../booking/booking.html?courseId=" + course.id + "&type=distance";

  if (!course.offersClassroom) {
    bookClassroom.hidden = true;
    bookDistance.textContent = "Boka";
    bookDistance.classList.remove("button-secondary");
  }

  if (!course.offersDistance) {
    bookDistance.hidden = true;
    bookClassroom.textContent = "Boka";
  }
};

document.addEventListener("DOMContentLoaded", initApp);

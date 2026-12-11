const initApp = () => {
  const courseId = new URLSearchParams(location.search).get("courseId");
  const course = courses.find((course) => course.id === Number(courseId));
  document.querySelector("#course-title").textContent = course.title;
  document.querySelector("#course-number").textContent = course.number;
  document.querySelector("#course-description").textContent =
    course.description;
  document.querySelector("#course-days").textContent = course.days + " dagar";
  document.querySelector("#course-price").textContent = course.price + " kr";
  document.querySelector("#course-image").src =
    "../../assets/images/" + course.imageUrl;
  document.querySelector("#course-image").alt = course.title;
  const teacher = teachers.find((teacher) => teacher.id === course.teacherId);
  document.querySelector("#course-teacher").textContent = teacher.name;
  document.querySelector("#course-dates").textContent =
    course.startDate + " till " + course.endDate;
  document.querySelector("#course-format").textContent = course.format;
  const contentList = document.querySelector("#course-content");
  course.content.map((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    listItem.classList.add("content-item");
    contentList.appendChild(listItem);
  });
  document.querySelector("#course-rating-value").textContent = course.rating;
  document.querySelector("#course-rating-count").textContent =
    course.ratingCount;
  document
    .querySelector("#course-rating-stars")
    .style.setProperty("--rating", course.rating);
};

document.addEventListener("DOMContentLoaded", initApp);

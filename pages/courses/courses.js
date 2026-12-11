const courseList = document.querySelector("#course-list");

const initApp = () => {
  displayCourses(courses, courseList, "../../");
};

document.addEventListener("DOMContentLoaded", initApp);

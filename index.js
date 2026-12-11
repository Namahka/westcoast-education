const popularCourses = document.querySelector("#popular-courses");

const initApp = () => {
  const popularCoursesList = courses.filter((course) => course.isPopular);
  displayCourses(popularCoursesList, popularCourses, "");
};

document.addEventListener("DOMContentLoaded", initApp);

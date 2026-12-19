const popularCourses = document.querySelector("#popular-courses");

const initApp = async () => {
  const courses = await httpGet("/courses");

  if (!courses) {
    displayMessage(popularCourses, "Kunde inte hämta kurserna just nu.");
    return;
  }

  const popularCoursesList = courses.filter((course) => course.isPopular);
  displayCourses(popularCoursesList, popularCourses, "");
};

document.addEventListener("DOMContentLoaded", initApp);

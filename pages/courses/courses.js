const courseList = document.querySelector("#course-list");

const initApp = async () => {
  const courses = await httpGet("/courses");

  if (!courses) {
    displayMessage(courseList, "Det gick inte att hämta kurserna.");
    return;
  }

  displayCourses(courses, courseList, "../../");
};

document.addEventListener("DOMContentLoaded", initApp);

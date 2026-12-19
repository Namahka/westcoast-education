let courses = [];
let teachers = [];
let bookings = [];
let courseToDelete = null;

const adminMessage = document.querySelector("#admin-message");
const deleteDialog = document.querySelector("#delete-dialog");

const loadData = async () => {
  courses = await httpGet("/courses");
  teachers = await httpGet("/teachers");
  bookings = await httpGet("/bookings");

  if (!courses || !teachers || !bookings) {
    return false;
  }

  return true;
};

const fillTeacherSelect = (select, selectedId) => {
  select.innerHTML = "";

  const firstOption = document.createElement("option");
  firstOption.value = "";
  firstOption.textContent = "Välj lärare";
  select.appendChild(firstOption);

  teachers.forEach((teacher) => {
    const option = document.createElement("option");
    option.value = teacher.id;
    option.textContent = teacher.name;

    if (String(teacher.id) === String(selectedId)) {
      option.selected = true;
    }

    select.appendChild(option);
  });
};

const renderCourses = () => {
  const courseList = document.querySelector("#admin-course-list");
  courseList.innerHTML = "";

  courses.forEach((course) => {
    const row = document.createElement("tr");

    const titleCell = document.createElement("td");
    titleCell.textContent = course.title;

    const numberCell = document.createElement("td");
    numberCell.textContent = course.number;

    const teacherCell = document.createElement("td");
    const teacherSelect = document.createElement("select");
    teacherSelect.classList.add("form-input", "row-teacher");
    fillTeacherSelect(teacherSelect, course.teacherId);
    teacherSelect.addEventListener("change", () => {
      changeTeacher(course, teacherSelect.value);
    });
    teacherCell.appendChild(teacherSelect);

    const deleteCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("button", "button-secondary", "row-delete");
    deleteButton.textContent = "Ta bort";
    deleteButton.addEventListener("click", () => {
      openDeleteDialog(course);
    });
    deleteCell.appendChild(deleteButton);

    row.appendChild(titleCell);
    row.appendChild(numberCell);
    row.appendChild(teacherCell);
    row.appendChild(deleteCell);

    courseList.appendChild(row);
  });
};

const renderBookings = () => {
  const bookingsList = document.querySelector("#bookings-list");
  bookingsList.innerHTML = "";

  courses.forEach((course) => {
    const courseBookings = bookings.filter(
      (booking) => String(booking.courseId) === String(course.id),
    );

    const group = document.createElement("div");
    group.classList.add("card", "booking-group");

    const heading = document.createElement("h3");
    heading.textContent = course.title + " ";

    const count = document.createElement("span");
    count.classList.add("booking-count");
    count.textContent = "(" + courseBookings.length + " bokade)";
    heading.appendChild(count);

    group.appendChild(heading);

    if (courseBookings.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "Inga bokningar än.";
      group.appendChild(empty);
    } else {
      const table = document.createElement("table");
      table.classList.add("table");

      const headRow = document.createElement("tr");

      const nameHeading = document.createElement("th");
      nameHeading.textContent = "Namn";

      const emailHeading = document.createElement("th");
      emailHeading.textContent = "E-post";

      const phoneHeading = document.createElement("th");
      phoneHeading.textContent = "Telefon";

      const typeHeading = document.createElement("th");
      typeHeading.textContent = "Typ";

      headRow.appendChild(nameHeading);
      headRow.appendChild(emailHeading);
      headRow.appendChild(phoneHeading);
      headRow.appendChild(typeHeading);
      table.appendChild(headRow);

      courseBookings.forEach((booking) => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = booking.name;

        const emailCell = document.createElement("td");
        emailCell.textContent = booking.email;

        const phoneCell = document.createElement("td");
        phoneCell.textContent = booking.phone;

        const typeCell = document.createElement("td");
        if (booking.type === "classroom") {
          typeCell.textContent = "Klassrum";
        } else {
          typeCell.textContent = "Distans";
        }

        row.appendChild(nameCell);
        row.appendChild(emailCell);
        row.appendChild(phoneCell);
        row.appendChild(typeCell);
        table.appendChild(row);
      });

      const tableWrapper = document.createElement("div");
      tableWrapper.classList.add("table-wrapper");
      tableWrapper.appendChild(table);
      group.appendChild(tableWrapper);
    }

    bookingsList.appendChild(group);
  });
};

const renderAll = () => {
  fillTeacherSelect(document.querySelector("#course-teacher-input"), "");
  renderCourses();
  renderBookings();
};

const addCourse = async (event) => {
  event.preventDefault();
  adminMessage.textContent = "";

  const startDate = document.querySelector("#course-start-input").value;
  const endDate = document.querySelector("#course-end-input").value;

  if (endDate < startDate) {
    adminMessage.textContent = "Slutdatum kan inte vara före startdatum.";
    return;
  }

  const offersClassroom = document.querySelector(
    "#course-classroom-input",
  ).checked;
  const offersDistance = document.querySelector(
    "#course-distance-input",
  ).checked;

  if (!offersClassroom && !offersDistance) {
    adminMessage.textContent = "Välj minst ett upplägg.";
    return;
  }

  const teacherId = document.querySelector("#course-teacher-input").value;
  const teacher = teachers.find((teacher) => String(teacher.id) === teacherId);

  const contentText = document.querySelector("#course-content-input").value;
  const lines = contentText.split("\n");
  const content = [];

  lines.forEach((line) => {
    if (line.trim() !== "") {
      content.push(line.trim());
    }
  });

  const newCourse = {
    title: document.querySelector("#course-title-input").value,
    number: document.querySelector("#course-number-input").value,
    description: document.querySelector("#course-description-input").value,
    days: Number(document.querySelector("#course-days-input").value),
    price: Number(document.querySelector("#course-cost-input").value),
    startDate: startDate,
    endDate: endDate,
    offersClassroom: offersClassroom,
    offersDistance: offersDistance,
    imageUrl: "",
    isPopular: false,
    teacherId: teacher.id,
    rating: 0,
    ratingCount: 0,
    content: content,
  };

  const savedCourse = await httpPost("/courses", newCourse);

  if (!savedCourse) {
    adminMessage.textContent =
      "Kursen kunde inte sparas. Är json-server igång?";
    return;
  }

  courses.push(savedCourse);

  document.querySelector("#add-course-form").reset();
  adminMessage.textContent = savedCourse.title + " har lagts till.";
  renderAll();
};

const addTeacher = async (event) => {
  event.preventDefault();
  adminMessage.textContent = "";

  const teacherForm = event.target;
  const formData = new FormData(teacherForm);
  const newTeacher = Object.fromEntries(formData.entries());

  const savedTeacher = await httpPost("/teachers", newTeacher);

  if (!savedTeacher) {
    adminMessage.textContent =
      "Läraren kunde inte sparas. Är json-server igång?";
    return;
  }

  teachers.push(savedTeacher);

  teacherForm.reset();
  adminMessage.textContent = savedTeacher.name + " har lagts till.";
  renderAll();
};

const changeTeacher = async (course, teacherId) => {
  const teacher = teachers.find((teacher) => String(teacher.id) === teacherId);

  if (!teacher) {
    return;
  }

  const updatedCourse = await httpPatch("/courses/" + course.id, {
    teacherId: teacher.id,
  });

  if (!updatedCourse) {
    adminMessage.textContent =
      "Läraren kunde inte bytas. Är json-server igång?";
    return;
  }

  course.teacherId = teacher.id;
  adminMessage.textContent =
    teacher.name + " är nu lärare för " + course.title + ".";
};

const openDeleteDialog = (course) => {
  courseToDelete = course;
  document.querySelector("#delete-dialog-text").textContent =
    "Vill du ta bort " + course.title + "?";
  deleteDialog.showModal();
};

const deleteCourse = async () => {
  const deleted = await httpDelete("/courses/" + courseToDelete.id);
  deleteDialog.close();

  if (!deleted) {
    adminMessage.textContent =
      "Kursen kunde inte tas bort. Är json-server igång?";
    return;
  }

  adminMessage.textContent = courseToDelete.title + " har tagits bort.";
  courses = courses.filter(
    (course) => String(course.id) !== String(courseToDelete.id),
  );
  courseToDelete = null;
  renderAll();
};

const initApp = async () => {
  const success = await loadData();

  if (!success) {
    adminMessage.textContent =
      "Kunde inte hämta datan";
    return;
  }

  renderAll();
};

document
  .querySelector("#add-course-form")
  .addEventListener("submit", addCourse);
document
  .querySelector("#add-teacher-form")
  .addEventListener("submit", addTeacher);
document
  .querySelector("#confirm-delete")
  .addEventListener("click", deleteCourse);
document
  .querySelector("#cancel-delete")
  .addEventListener("click", () => deleteDialog.close());
document.addEventListener("DOMContentLoaded", initApp);

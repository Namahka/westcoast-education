const getFormatText = (course) => {
  if (course.offersClassroom && course.offersDistance) {
    return "Klassrum och distans";
  }

  if (course.offersClassroom) {
    return "Klassrum";
  }

  return "Distans";
};

const displayCourses = (courseArray, list, path) => {
  courseArray.forEach((course) => {
    const card = createCard();

    const title = document.createElement("h3");
    title.textContent = course.title;
    title.classList.add("card-title");

    const facts = createSpan(
      course.days + " dagar · " + getFormatText(course),
      "fact-value",
    );

    const body = document.createElement("div");
    body.classList.add("card-body");

    const footer = document.createElement("div");
    footer.classList.add("card-footer");

    const price = createSpan(course.price + " kr", "card-price");

    const link = document.createElement("a");
    link.textContent = "Läs mer";
    link.href = path + "pages/course/course.html?courseId=" + course.id;
    link.classList.add("button", "button-secondary");

    let imageName = "placeholder.svg";
    if (course.imageUrl) {
      imageName = course.imageUrl;
    }

    const image = createImage(
      path + "assets/images/" + imageName,
      course.title,
      course.id,
    );
    image.classList.add("card-image");

    footer.appendChild(price);
    footer.appendChild(link);
    body.appendChild(title);
    body.appendChild(facts);
    body.appendChild(footer);
    card.appendChild(image);
    card.appendChild(body);
    list.appendChild(card);
  });

  const images = Array.from(list.querySelectorAll(".course-card img"));
  addImageNavigationClickHandler(images, path + "pages/course/course.html");
};

const displayMessage = (list, message) => {
  list.innerHTML = "";

  const item = document.createElement("li");
  item.textContent = message;
  list.appendChild(item);
};

const createCard = () => {
  const card = document.createElement("li");
  card.classList.add("course-card");
  return card;
};

const createSpan = (text, className) => {
  const span = document.createElement("span");
  span.textContent = text;
  span.classList.add(className);
  return span;
};

const createImage = (imageUrl, alt, id) => {
  const image = document.createElement("img");
  image.setAttribute("src", imageUrl);
  image.setAttribute("alt", alt);
  image.setAttribute("id", id);
  return image;
};

const addImageNavigationClickHandler = (images, url) => {
  images.forEach((image) => {
    const id = image.getAttribute("id");
    image.addEventListener("click", () => {
      location.href = url + "?courseId=" + id;
    });
  });
};

const setupLogoutLink = () => {
  if (localStorage.getItem("isLoggedIn") !== "true") {
    return;
  }

  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    if (link.textContent.trim() === "Logga in") {
      link.textContent = "Logga ut";
      link.href = "#";

      link.addEventListener("click", (event) => {
        event.preventDefault();
        localStorage.removeItem("isLoggedIn");
        location.reload();
      });
    }
  });
};

document.addEventListener("DOMContentLoaded", setupLogoutLink);

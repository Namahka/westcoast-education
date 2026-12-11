const popularCourses = document.querySelector("#popular-courses");

const initApp = () => {
  loadPopularCourses();
};

const loadPopularCourses = () => {
  const popularCoursesList = courses.filter((course) => course.isPopular);
  displayPopularCourses(popularCoursesList);
};
const displayPopularCourses = (popularList) => {
  popularList.map((course) => {
    const card = createCard();
    const title = document.createElement("h3");
    const days = createSpan(course.days + " dagar", "fact-value");
    title.textContent = course.title;
    title.classList.add("card-title");
    const body = document.createElement("div");
    body.classList.add("card-body");
    const footer = document.createElement("div");
    footer.classList.add("card-footer");
    const price = createSpan(course.price + " kr", "card-price");
    footer.appendChild(price);
    const link = document.createElement("a");
    link.textContent = "Läs mer";
    link.href = "pages/course/course.html?courseId=" + course.id;
    link.classList.add("button", "button-secondary");
    footer.appendChild(link);
    const image = createImage(
      "assets/images/" + course.imageUrl,
      course.title,
      course.id,
    );
    image.classList.add("card-image");
    body.appendChild(title);
    body.appendChild(days);
    body.appendChild(footer);
    card.appendChild(image);
    card.appendChild(body);
    popularCourses.appendChild(card);
  });

  const images = Array.from(document.querySelectorAll(".course-card img"));
  addImageNavigationClickHandler(images, "pages/course/course.html");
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
  images.map((image) => {
    const id = image.getAttribute("id");
    image.addEventListener("click", () => {
      location.href = `${url}?courseId=${id}`;
    });
  });
};
document.addEventListener("DOMContentLoaded", initApp);

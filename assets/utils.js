const displayCourses = (courseArray, list, path) => {
  courseArray.map((course) => {
    const card = createCard();
    const title = document.createElement("h3");
    title.textContent = course.title;
    title.classList.add("card-title");
    const days = createSpan(course.days + " dagar", "fact-value");
    const body = document.createElement("div");
    body.classList.add("card-body");
    const footer = document.createElement("div");
    footer.classList.add("card-footer");
    const price = createSpan(course.price + " kr", "card-price");
    const link = document.createElement("a");
    link.textContent = "Läs mer";
    link.href = path + "pages/course/course.html?courseId=" + course.id;
    link.classList.add("button", "button-secondary");
    const image = createImage(
      path + "assets/images/" + course.imageUrl,
      course.title,
      course.id,
    );
    image.classList.add("card-image");
    footer.appendChild(price);
    footer.appendChild(link);
    body.appendChild(title);
    body.appendChild(days);
    body.appendChild(footer);
    card.appendChild(image);
    card.appendChild(body);
    list.appendChild(card);
  });

  const images = Array.from(list.querySelectorAll(".course-card img"));
  addImageNavigationClickHandler(images, path + "pages/course/course.html");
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

// Fetch JSON data
async function fetchJSON(path) {
  try {
    const res = await fetch(path);
    if (!res.ok) throw new Error("Couldn't load " + path);
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}

// ---------------------------
// About Me Section
async function loadAboutMe() {
  const aboutData = await fetchJSON("data/aboutMeData.json");
  if (!aboutData) return;

  const aboutMeDiv = document.getElementById("aboutMe");

  // create paragraph
  const p = document.createElement("p");
  p.textContent = aboutData.aboutMe;

  // create headshot container
  const headshotDiv = document.createElement("div");
  headshotDiv.classList.add("headshotContainer");

  const img = document.createElement("img");
  img.src = aboutData.headshot;
  img.alt = "My headshot";
  headshotDiv.appendChild(img);

  // append to aboutMe
  aboutMeDiv.appendChild(p);
  aboutMeDiv.appendChild(headshotDiv);
}

// ---------------------------
// Projects Section
let projects = [];
let currentIndex = 0;

async function loadProjects() {
  projects = await fetchJSON("data/projectsData.json");
  if (!projects) return;

  const listContainer = document.getElementById("projectList");

  projects.forEach((proj, i) => {
    const card = document.createElement("div");
    card.classList.add("projectCard");
    card.id = proj.project_id;

    card.style.backgroundImage = `url(${proj.card_image || "images/card_placeholder_bg.webp"})`;

    const title = document.createElement("h4");
    title.textContent = proj.project_name || "Untitled Project";

    const desc = document.createElement("p");
    desc.textContent = proj.short_description || "No description available";

    card.appendChild(title);
    card.appendChild(desc);

    // update spotlight on click
    card.addEventListener("click", () => showSpotlight(i));

    listContainer.appendChild(card);
  });

  // default spotlight
  showSpotlight(0);

  setupProjectNav();
}

function showSpotlight(index) {
  currentIndex = index;
  const proj = projects[index];
  const spotlight = document.getElementById("projectSpotlight");
  const spotlightTitles = document.getElementById("spotlightTitles");

  spotlightTitles.innerHTML = "";

  spotlight.style.backgroundImage = `url(${proj.spotlight_image || "images/spotlight_placeholder_bg.webp"})`;

  const title = document.createElement("h3");
  title.textContent = proj.project_name || "Untitled Project";

  const desc = document.createElement("p");
  desc.textContent = proj.long_description || "No details provided";

  const link = document.createElement("a");
  link.href = proj.url || "#";
  link.textContent = "See more...";
  link.target = "_blank";

  spotlightTitles.appendChild(title);
  spotlightTitles.appendChild(desc);
  spotlightTitles.appendChild(link);
}

// ---------------------------
// Project navigation arrows
function setupProjectNav() {
  const arrows = document.getElementById("projectNavArrows");
  const listContainer = document.getElementById("projectList");

  const leftArrow = arrows.querySelector(".arrow-left");
  const rightArrow = arrows.querySelector(".arrow-right");

  function scrollList(dir) {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const scrollAmount = 250;

    if (isMobile) {
      listContainer.scrollBy({ left: dir * scrollAmount, behavior: "smooth" });
    } else {
      listContainer.scrollBy({ top: dir * scrollAmount, behavior: "smooth" });
    }
  }

  leftArrow.addEventListener("click", () => scrollList(-1));
  rightArrow.addEventListener("click", () => scrollList(1));
}

// ---------------------------
// Form validation
function setupFormValidation() {
  const form = document.getElementById("formSection");
  const emailInput = document.getElementById("contactEmail");
  const messageInput = document.getElementById("contactMessage");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const charCount = document.getElementById("charactersLeft");

  const illegalChars = /[^a-zA-Z0-9@._-]/;
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  messageInput.addEventListener("input", () => {
    const used = messageInput.value.length;
    charCount.textContent = `Characters: ${used}/300`;
    if (used > 300) charCount.classList.add("error");
    else charCount.classList.remove("error");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    emailError.textContent = "";
    messageError.textContent = "";

    if (!emailInput.value.trim()) {
      emailError.textContent = "Email is required";
      valid = false;
    } else if (!validEmail.test(emailInput.value)) {
      emailError.textContent = "Invalid email address";
      valid = false;
    } else if (illegalChars.test(emailInput.value)) {
      emailError.textContent = "Email has illegal characters";
      valid = false;
    }

    if (!messageInput.value.trim()) {
      messageError.textContent = "Message is required";
      valid = false;
    } else if (illegalChars.test(messageInput.value)) {
      messageError.textContent = "Message has illegal characters";
      valid = false;
    } else if (messageInput.value.length > 300) {
      messageError.textContent = "Message too long";
      valid = false;
    }

    if (valid) {
      alert("Message sent!");
      form.reset();
      charCount.textContent = "Characters: 0/300";
    }
  });
}

// ---------------------------
document.addEventListener("DOMContentLoaded", () => {
  loadAboutMe();
  loadProjects();
  setupFormValidation();
});

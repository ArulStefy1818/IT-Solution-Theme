// =========================
// SERVICE CARD SCROLL ANIMATION
// =========================

const serviceCards =
document.querySelectorAll(".service-card");

const serviceObserver =
new IntersectionObserver((entries)=>{

  entries.forEach((entry)=>{

    if(entry.isIntersecting){

      entry.target.classList.add("show");

    }

  });

},{
  threshold:0.2
});

serviceCards.forEach((card)=>{

  serviceObserver.observe(card);

});

// =========================
// TESTIMONIAL CARD SCROLL ANIMATION
// =========================

const testimonialCards =
document.querySelectorAll(".testimonial-card");

const testimonialObserver =
new IntersectionObserver((entries)=>{

  entries.forEach((entry)=>{

    if(entry.isIntersecting){

      entry.target.classList.add("show");

    }

  });

},{
  threshold:0.2
});

testimonialCards.forEach((card)=>{

  testimonialObserver.observe(card);

});

// =========================
// PRICING CARD SCROLL ANIMATION
// =========================

const pricingCards =
document.querySelectorAll(".pricing-card");

const pricingObserver =
new IntersectionObserver((entries)=>{

  entries.forEach((entry)=>{

    if(entry.isIntersecting){

      entry.target.classList.add("show");

    }

  });

},{
  threshold:0.2
});

pricingCards.forEach((card)=>{

  pricingObserver.observe(card);

});

// =========================
// MOBILE MENU
// =========================

const menuToggle =
document.getElementById("menu-toggle");

const navbar =
document.getElementById("navbar");

const closeMenu =
document.getElementById("close-menu");

// OPEN MENU

if(menuToggle){

  menuToggle.addEventListener("click", ()=>{

    navbar.classList.toggle("active");

    menuToggle.classList.toggle("active");

  });

}

// CLOSE MENU

if(closeMenu){

  closeMenu.addEventListener("click", ()=>{

    navbar.classList.remove("active");

    menuToggle.classList.remove("active");

  });

}

// =========================
// FEATURE BOX SCROLL ANIMATION
// =========================

const featureBoxes =
document.querySelectorAll(".feature-box");

window.addEventListener("scroll", () => {

  featureBoxes.forEach((box) => {

    const boxTop =
    box.getBoundingClientRect().top;

    const triggerPoint =
    window.innerHeight - 100;

    if(boxTop < triggerPoint){

      box.classList.add("show");

    }

  });

});

// =========================
// OPTIONAL HOVER EFFECT
// =========================

const features =
document.querySelectorAll(".feature-box");

features.forEach((item) => {

  item.addEventListener("mouseenter", () => {

    item.style.transition =
    "0.5s ease";

  });

});

// =========================
// ABOUT TITLE ANIMATION
// =========================

const aboutTitle =
document.querySelector(".about-right h1");

window.addEventListener("load", () => {

  if(aboutTitle){

    aboutTitle.style.opacity = "1";

    aboutTitle.style.transform =
    "translateY(0)";

  }

});

// =========================
// WHY CHOOSE SECTION ANIMATION
// =========================

window.addEventListener("scroll", () => {

  document
  .querySelectorAll(
    ".why-left, .why-right, .why-feature-box"
  )

  .forEach(el => {

    const top =
    el.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){

      el.classList.add("show");

    }

  });

});

// =========================
// TESTIMONIAL SLIDER
// =========================

const testimonialContainer =
document.querySelector(".testimonial-container");

const nextBtn =
document.querySelectorAll(".testimonial-btn")[1];

const prevBtn =
document.querySelectorAll(".testimonial-btn")[0];

let currentIndex = 0;

// RESPONSIVE CARDS

function getCardsPerView(){

  if(window.innerWidth <= 768){

    return 1;

  }else if(window.innerWidth <= 1100){

    return 2;

  }else{

    return 3;

  }

}

// UPDATE SLIDER

function updateSlider(){

  if(!testimonialContainer) return;

  const cardsPerView =
  getCardsPerView();

  const cardWidth =
  testimonialCards[0].offsetWidth + 25;

  testimonialContainer.style.transform =
  `translateX(-${currentIndex * cardWidth}px)`;

}

// NEXT BUTTON

if(nextBtn){

  nextBtn.addEventListener("click", () => {

    const cardsPerView =
    getCardsPerView();

    const maxIndex =
    testimonialCards.length - cardsPerView;

    if(currentIndex < maxIndex){

      currentIndex++;

    }else{

      currentIndex = 0;

    }

    updateSlider();

  });

}

// PREV BUTTON

if(prevBtn){

  prevBtn.addEventListener("click", () => {

    const cardsPerView =
    getCardsPerView();

    const maxIndex =
    testimonialCards.length - cardsPerView;

    if(currentIndex > 0){

      currentIndex--;

    }else{

      currentIndex = maxIndex;

    }

    updateSlider();

  });

}

// WINDOW RESIZE

window.addEventListener("resize", () => {

  updateSlider();

});

// INIT

updateSlider();

// =========================
// PRICING TOGGLE BUTTON
// =========================

const toggleButtons =
document.querySelectorAll(".toggle-btn");

toggleButtons.forEach((button)=>{

  button.addEventListener("click", ()=>{

    toggleButtons.forEach((btn)=>{

      btn.classList.remove("active");

    });

    button.classList.add("active");

  });

});

// =========================
// ACTIVE PRICING CARD
// =========================

pricingCards.forEach((card)=>{

  card.addEventListener("mouseenter", ()=>{

    pricingCards.forEach((item)=>{

      item.classList.remove("active");

    });

    card.classList.add("active");

  });

});

// =========================
// CONTACT FORM VALIDATION
// =========================

const contactForm =
document.querySelector(".contact-form");

const nameInput =
document.querySelector('input[type="text"]');

const emailInput =
document.querySelector('input[type="email"]');

const subjectInput =
document.querySelectorAll('input[type="text"]')[1];

const messageInput =
document.querySelector("textarea");

// =========================
// ERROR MESSAGE FUNCTION
// =========================

function showError(input, message){

  // REMOVE OLD ERROR

  const oldError =
  input.parentElement.querySelector(".error-text");

  if(oldError){
    oldError.remove();
  }

  // CREATE ERROR

  const error =
  document.createElement("small");

  error.className = "error-text";

  error.innerText = message;

  error.style.color = "#ff4d4d";

  error.style.fontSize = "14px";

  error.style.marginTop = "8px";

  error.style.display = "block";

  input.parentElement.appendChild(error);

  // INPUT BORDER

  input.style.border =
  "1px solid #ff4d4d";

}

// =========================
// REMOVE ERROR
// =========================

function removeError(input){

  const oldError =
  input.parentElement.querySelector(".error-text");

  if(oldError){
    oldError.remove();
  }

  input.style.border =
  "1px solid rgba(255,255,255,0.08)";

}

// =========================
// NAME VALIDATION
// =========================

function isValidName(name){

  const namePattern =
  /^[A-Za-z ]+$/;

  return namePattern.test(name);

}

// =========================
// EMAIL VALIDATION
// =========================

function isValidEmail(email){

  const emailPattern =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailPattern.test(email);

}

// =========================
// FORM SUBMIT
// =========================

contactForm.addEventListener("submit",(e)=>{

  e.preventDefault();

  let valid = true;

  // GET VALUES

  const name =
  nameInput.value.trim();

  const email =
  emailInput.value.trim();

  const subject =
  subjectInput.value.trim();

  const message =
  messageInput.value.trim();

  // =========================
  // NAME CHECK
  // =========================

  if(name === ""){

    showError(
      nameInput,
      "Name is required"
    );

    valid = false;

  }

  else if(!isValidName(name)){

    showError(
      nameInput,
      "Name should contain only alphabets"
    );

    valid = false;

  }

  else{

    removeError(nameInput);

  }

  // =========================
  // EMAIL CHECK
  // =========================

  if(email === ""){

    showError(
      emailInput,
      "Email is required"
    );

    valid = false;

  }

  else if(!isValidEmail(email)){

    showError(
      emailInput,
      "Enter valid email format"
    );

    valid = false;

  }

  else{

    removeError(emailInput);

  }

  // =========================
  // SUBJECT CHECK
  // =========================

  if(subject === ""){

    showError(
      subjectInput,
      "Subject is required"
    );

    valid = false;

  }

  else{

    removeError(subjectInput);

  }

  // =========================
  // MESSAGE CHECK
  // =========================

  if(message === ""){

    showError(
      messageInput,
      "Message cannot be empty"
    );

    valid = false;

  }

  else{

    removeError(messageInput);

  }

  // =========================
  // SUCCESS
  // =========================

  if(valid){

    // REDIRECT TO 404 PAGE

    window.location.href =
    "404.html";

  }

});

// =========================
// REMOVE ERROR ON TYPING
// =========================

const allInputs =
document.querySelectorAll(
  "input, textarea"
);

allInputs.forEach((input)=>{

  input.addEventListener("input",()=>{

    removeError(input);

  });

});

/* =========================
   STICKY NAVBAR
========================= */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    header.classList.add("scrolled");

  }

  else{

    header.classList.remove("scrolled");

  }

});
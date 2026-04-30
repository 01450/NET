const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () => {

    // Collapse other expanded cards
    cards.forEach(c => {
      if (c !== card) {
        c.classList.remove("card-expanded");
      }
    });

    // Toggle clicked card
    card.classList.toggle("card-expanded");

    // Add details dynamically if not already
    if (!card.querySelector(".card-details")) {
      const details = document.createElement("div");
      details.classList.add("card-details");
      details.textContent = card.dataset.details;
      card.appendChild(details);
    }
  });
});
// help.js

// Select all FAQ question buttons
const questions = document.querySelectorAll('.question');

questions.forEach(question => {
  question.addEventListener('click', () => {
    // Toggle active class
    question.classList.toggle('active');

    // Toggle the answer
    const answer = question.nextElementSibling; // assumes .answer is right after button
    if (answer.style.maxHeight) {
      answer.style.maxHeight = null; // collapse
    } else {
      answer.style.maxHeight = answer.scrollHeight + "px"; // expand
    }
  });
});
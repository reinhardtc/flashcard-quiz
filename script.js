//deck array
const deck = [
  {
    question: "var vs let vs const?",
    answer:
      "var is function-scoped and hoisted. let and const are block-scoped. let can be reassigned; const can't (but objects/arrays it holds can still be mutated).",
  },
  {
    question: "== vs ===?",
    answer:
      "== coerces types before comparing ('5' == 5 is true). === compares value and type ('5' === 5 is false). Prefer ===.",
  },
  {
    question: "What is a closure?",
    answer:
      "A function that remembers the variables from the scope where it was created, even after that scope has finished running.",
  },
  {
    question: "What is hoisting?",
    answer:
      "Declarations are registered before code runs. Functions are fully hoisted; var is hoisted as undefined; let/const can't be used before declaration (temporal dead zone).",
  },
  {
    question: "map vs filter vs reduce?",
    answer:
      "map transforms each item into a new array. filter keeps items that pass a test. reduce combines all items into a single value.",
  },
  {
    question: "How do arrow functions treat 'this'?",
    answer:
      "They have no own 'this'; they inherit it from the surrounding scope. Regular functions set 'this' based on how they're called.",
  },
  {
    question: "What are a Promise's three states?",
    answer: "Pending, fulfilled, or rejected. Once settled, it can't change.",
  },
  {
    question: "What does async/await do?",
    answer:
      "It lets you write Promise-based code like synchronous code. async functions return a Promise; await pauses until it settles. Use try/catch for errors.",
  },
  {
    question: "Spread vs rest (...)?",
    answer:
      "Spread expands an iterable/object into individual items ([...arr]). Rest collects remaining items into an array (function f(...args)).",
  },
  {
    question: "null vs undefined?",
    answer:
      "undefined means a value was never assigned. null is an intentional 'no value'. null == undefined is true; null === undefined is false.",
  },
];

// global variables
const progress = document.getElementById("progress");
const cardSide = document.getElementById("card-side");
const cardText = document.getElementById("card-text");
const prevBtn = document.getElementById("prev");
const flipBtn = document.getElementById("flip");
const nextBtn = document.getElementById("next");
const knownBtn = document.getElementById("known");
const unknownBtn = document.getElementById("unknown");
const card = document.getElementById("card");
const knownCount = document.getElementById("known-count");
const unknownCount = document.getElementById("unknown-count");
const finishBtn = document.getElementById("finish");
const quiz = document.getElementById("quiz");
const summary = document.getElementById("summary");
const summaryText = document.getElementById("summary-text");
const missedList = document.getElementById("missed-list");
const restartBtn = document.getElementById("restart");
let quizFinished = false;
let activeCardIndex = 0;
let isCardFlipped = false;

function wrapIndex(index, length) {
  if (index < 0) {
    return length - 1;
  } else if (index >= length) {
    return 0;
  } else {
    return index;
  }
}

// render active card
function render() {
  const currentCard = deck[activeCardIndex];
  const currentScore = getScore(deck);
  progress.textContent = `Card ${activeCardIndex + 1} of ${deck.length}`;
  cardSide.textContent = isCardFlipped ? "Answer" : "Question";
  cardText.textContent = isCardFlipped ? currentCard.answer : currentCard.question;
  card.classList.toggle("known", currentCard.status === "known");
  card.classList.toggle("unknown", currentCard.status === "unknown");
  knownCount.textContent = currentScore.known;
  unknownCount.textContent = currentScore.unknown;
  quiz.hidden = quizFinished;
  summary.hidden = !quizFinished;
  summaryText.textContent = `You know ${currentScore.known} out of ${currentScore.total} (${currentScore.percent}%)`;

  if (quizFinished) {
    missedList.textContent = "";
    deck.forEach((cardObj) => {
      if (cardObj.status !== "known") {
        const reviewListItem = document.createElement("li");
        reviewListItem.textContent = cardObj.question;
        missedList.appendChild(reviewListItem);
      }
    });
  }
}

// get the known and unknown tallies update
function getScore(deck) {
  const score = { known: 0, unknown: 0, unmarked: 0, total: deck.length, percent: 0 };
  deck.forEach((cardObj) => {
    if (cardObj.status === "known") {
      score.known++;
    } else if (cardObj.status === "unknown") {
      score.unknown++;
    } else {
      score.unmarked++;
    }
  });
  score.percent = Math.round((score.known / score.total) * 100);
  return score;
}

// event listeners
flipBtn.addEventListener("click", () => {
  isCardFlipped = !isCardFlipped;
  render();
});

prevBtn.addEventListener("click", () => {
  activeCardIndex = wrapIndex(activeCardIndex - 1, deck.length);
  isCardFlipped = false;
  render();
});

nextBtn.addEventListener("click", () => {
  activeCardIndex = wrapIndex(activeCardIndex + 1, deck.length);
  isCardFlipped = false;
  render();
});

unknownBtn.addEventListener("click", () => {
  deck[activeCardIndex].status = "unknown";
  render();
});

knownBtn.addEventListener("click", () => {
  deck[activeCardIndex].status = "known";
  render();
});

finishBtn.addEventListener("click", () => {
  quizFinished = true;
  render();
});

restartBtn.addEventListener("click", () => {
  activeCardIndex = 0;
  isCardFlipped = false;
  quizFinished = false;
  deck.forEach((cardObj) => {
    cardObj.status = undefined;
  });
  render();
});

render();

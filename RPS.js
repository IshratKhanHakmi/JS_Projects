let usrScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let result = document.querySelector(".result p");
let cScore = document.querySelector("#c-score");
let uScore = document.querySelector("#u-score");
let h3 = document.querySelector("h3");

const compChoice = () => {
  let values = ["rock", "paper", "scissors"];
  let idx = Math.floor(Math.random() * 3);
  return values[idx];
};

const drawGame = () => {
  result.innerText = `Draw!`;
  result.style.backgroundColor = "darkBlue";
};

const showWinner = (userWin, userChoice, cChoice) => {
  if (userWin) {
    result.innerText = `Your ${userChoice} Beated ${cChoice}!`;
    result.style.backgroundColor = "green";
    uScore.innerText = ++usrScore;
  } else {
    result.innerText = `Computer's ${cChoice} Beated your ${userChoice}!`;
    result.style.backgroundColor = "red";
    cScore.innerText = ++compScore;
  }
};

const playGame = (userChoice) => {
  let cChoice = compChoice();
  if (userChoice === cChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice == "rock") {
      // scissors , paper
      userWin = cChoice === "scissors" ? true : false;
    } else if (userChoice == "paper") {
      //rock , scissors
      userWin = cChoice === "rock" ? true : false;
    } else {
      //rock , paper
      userWin = cChoice == "paper" ? false : true;
    }
    showWinner(userWin, userChoice, cChoice);
  }
};

choices.forEach((choice) => {
  const userChoice = choice.getAttribute("id");

  choice.addEventListener("click", () => {
    playGame(userChoice);

   // If choices are <div> or <img> elements, disabled does nothing
    if (usrScore >= 5 || compScore >= 5) {
      choices.forEach((c) => {
        c.style.pointerEvents = "none";
        c.style.opacity = "0.5";
      });
    }
  });
});

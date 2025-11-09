let humanScore = 0;
let computerScore = 0;
let gameOver = false;
const resultsDisplay = document.querySelector("#results");

function getComputerChoice() {
  let choice = Math.floor(Math.random() * 3);
  switch (choice) {
    case 0:
      return "rock";
    case 1:
      return "paper";
    case 2:
      return "scissors";
  }
}

function getHumanChoice() {
  let choice = prompt("Rock Paper or Scissors?: ");
  if (choice.toLowerCase() == "rock") {
    return "rock";
  } else if (choice.toLocaleLowerCase() == "paper") {
    return "paper";
  } else {
    return choice.toLocaleLowerCase() == "scissors" ? "scissors" : "Invalid";
  }
}

function playRound(computerChoice, userChoice) {
  const winnerDisplay = document.createElement("h1");
  const horizontalLine = document.createElement("hr");
  resultsDisplay.appendChild(horizontalLine);

  if (humanScore < 5 && computerScore < 5) {
    const choicesPara = document.createElement("p");
    choicesPara.innerHTML = `You: ${userChoice} <br>Computer: ${computerChoice}`;
    resultsDisplay.appendChild(choicesPara);

    const resultPara = document.createElement("p");

    if (computerChoice == userChoice) {
      resultPara.textContent = "It's a tie!";
    } else if (
      (computerChoice == "rock" && userChoice == "paper") ||
      (computerChoice == "paper" && userChoice == "scissors") ||
      (computerChoice == "scissors" && userChoice == "rock")
    ) {
      resultPara.textContent = `You win! ${userChoice} beats ${computerChoice}`;
      humanScore++;
      if (humanScore === 5) {
        winnerDisplay.textContent = "Game Over! You Win!";
        resultsDisplay.appendChild(winnerDisplay);
        gameOver = true;
      }
    } else {
      resultPara.textContent = `You lose! ${computerChoice} beats ${userChoice}`;
      computerScore++;
      if (computerScore === 5) {
        winnerDisplay.textContent = "Game Over! Computer Wins!";
        resultsDisplay.appendChild(winnerDisplay);
        gameOver = true;
      }
    }
    resultsDisplay.appendChild(resultPara);

    const scoreboard = document.createElement("p");
    scoreboard.innerHTML = `Your score: ${humanScore}<br>Computer Score: ${computerScore}`;
    resultsDisplay.appendChild(scoreboard);
  }
}

function playGame() {
  // for(i = 1; i <= 5; i++){
  //     const computerChoice = getComputerChoice();
  //     const userChoice = getHumanChoice();
  //     playRound(computerChoice, userChoice);
  //     console.log(`Your score: ${humanScore}\nComputer Score: ${computerScore}\n`);
  // }
  const buttons = document.querySelectorAll("button");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (gameOver) {
        const gameOverText = document.createElement("h1");
        gameOverText.textContent = "Refresh the page to play again.";
        document.querySelector("body").appendChild(gameOverText);
      } else {
        playRound(getComputerChoice(), button.textContent.toLowerCase());
      }
    });
  });
}

playGame();

let humanScore = 0;
let computerScore = 0;


function getComputerChoice(){
    let choice = Math.floor(Math.random() * 3);
    switch(choice){
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

function getHumanChoice(){
    let choice = prompt("Rock Paper or Scissors?: ");
    if (choice.toLowerCase() == "rock"){
        return "rock";
    }
    else if (choice.toLocaleLowerCase() == "paper"){
        return "paper";
    }
    else {
        return (choice.toLocaleLowerCase() == "scissors") ? "scissors" : "Invalid";
    }
}

function playRound(computerChoice, userChoice){
    console.log(`You: ${userChoice} \nComputer: ${computerChoice}`);
    if (computerChoice == userChoice){
        console.log("It's a tie!");
    }
    else if ((computerChoice == "rock" && userChoice == "paper") || 
             (computerChoice == "paper" && userChoice == "scissors") ||
             (computerChoice == "scissors" && userChoice == "rock")
            ){
        console.log(`You win! ${userChoice} beats ${computerChoice}`);
        humanScore++;
    }
    else {
        console.log(`You lose! ${computerChoice} beats ${userChoice}`);
        computerScore++;
    }
}

function playGame(){
    for(i = 1; i <= 5; i++){
        const computerChoice = getComputerChoice();
        const userChoice = getHumanChoice();
        playRound(computerChoice, userChoice);
        console.log(`Your score: ${humanScore}\nComputer Score: ${computerScore}\n`);
    }
}

playGame();
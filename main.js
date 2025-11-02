console.log("Hello, Rock Paper Scissors!");

const options = new Map();
options.set(0, "rock");
options.set(1, "paper");
options.set(2, "scissor");

let humanScore = 0;
let computerScore = 0;

playGame();

function playGame() {
  for (i = 0; i < 5; i++) {
    playRound();
  }
  congratulateWinner(calculateWinner());
}

function getComputerChoice() {
  let randomChoiceNumber = Math.floor(Math.random() * 3);
  return options.get(randomChoiceNumber);
}

function getHumanChoice() {
  let answer = "";
  answer = prompt("Enter rock, paper or scissor").toLocaleLowerCase();
  if (answer === "rock" || answer === "paper" || answer === "scissor") {
    return answer;
  }
  return "INVALID INPUT";
}

function playRound() {
  let humanChoice = getHumanChoice();
  let computerChoice = getComputerChoice();

  if (humanChoice === computerChoice) {
    alert("Nobody wins as you both chose the same.");
  } else if (
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "rock" && computerChoice === "scissor") ||
    (humanChoice === "scissor" && computerChoice === "paper")
  ) {
    humanWins(humanChoice, computerChoice);
  } else {
    computerWins(humanChoice, computerChoice);
  }
}

function logOutcome(winning, looding, winOrLoose) {
  console.log(
    `You ${winOrLoose}! ${firstToUpperCase(winning)} beats ${firstToUpperCase(
      looding
    )}`
  );
  alert(
    `You ${winOrLoose}! ${firstToUpperCase(winning)} beats ${firstToUpperCase(
      looding
    )}`
  );
}

function computerWins(humanChoice, computerChoice) {
  logOutcome(computerChoice, humanChoice, "loose");
  computerScore += 1;
}

function humanWins(humanChoice, computerChoice) {
  logOutcome(humanChoice, computerChoice, "win");
  humanScore += 1;
}

function firstToUpperCase(word) {
  return word.at(0).toUpperCase() + word.substring(1);
}

function resetScore() {
  humanScore = 0;
  computerScore = 0;
}

function calculateWinner() {
  return humanScore > computerScore ? "human" : "computer";
}

function congratulateWinner(winner) {
  if (winner === "human") {
    alert("Congrats to the winner: You");
  } else {
    alert("Congrats to the winner: The Computer");
  }
}

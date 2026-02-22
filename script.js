let rockbtn = document.querySelector("#rockbtn");
let paperbtn = document.querySelector("#paperbtn");
let scissorsbtn = document.querySelector("#scissorsbtn");
let results = document.querySelector(".results");
let plscore = document.querySelector(".plscore");
let coscore = document.querySelector(".coscore");

function getComputerChoice() {
    let x = Math.floor(Math.random() * 3) + 1;
    if (x === 1) {
        return "rock";
    } else if (x === 2) {
        return "paper";
    } else if (x === 3) {
        return "scissors";
    }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice) {
    let computerChoice = getComputerChoice();
    if (humanChoice === computerChoice) {
        results.textContent = "Tie! Both choose " + humanChoice;
    } else if (
        humanChoice === "rock" && computerChoice === "scissors" ||
        humanChoice === "paper" && computerChoice === "rock" ||
        humanChoice === "scissors" && computerChoice === "paper"
    ) {
        results.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
        humanScore += 1;
    } else {
        results.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
        computerScore += 1;
    }
    plscore.textContent = "Player Score: " + humanScore;
    coscore.textContent = "Computer Score: " + computerScore;
    if (humanScore >= 5) {
        results.textContent = "Human wins!";
    } else if (computerScore >= 5) {
        results.textContent = "Computer wins!";
    }
}

rockbtn.addEventListener("click", () => playRound("rock"));
paperbtn.addEventListener("click", () => playRound("paper"));
scissorsbtn.addEventListener("click", () => playRound("scissors"));
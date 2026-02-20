let playerScore = 0;
let computerScore = 0;

const playerDisplay = document.querySelector("#player-choice");
const computerDisplay = document.querySelector("computer-choice");
const resultDisplay = document.querySelector(".display-result");
const playerScoreDisplay = document.querySelector("#player-score");
const computerScoreDisplay = document.querySelector("#computer-score");

const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");

rockButton.addEventListener("click", () => playGame("rock"));
paperButton.addEventListener("click", () => playGame("paper"));
scissorsButton.addEventListener("click", () => playGame("scissors"));

function getComputerChoice(){
    const choices = ["paper", "rock", "scissors"];

    return choices[Math.floor(Math.random() * 3)];
}

function playRound(playerChoice, computerChoice){
    if (playerChoice === computerChoice){
        console.log("It's a draw!");
        return;
    }

    switch (playerChoice){
        case "paper":
            if (computerChoice === "rock"){
                console.log("You won!");
                playerScore++;
            } else{
                console.log("You lose!");
                computerScore++;
            }
            break;
        
        case "rock":
            if (computerChoice === "scissors"){
                console.log("You won!");
                playerScore++;
            } else{
                console.log("You lose!");
                computerScore++;
            }
            break;

        case "scissors":
            if (computerChoice === "paper"){
                console.log("You won!");
                playerScore++;
            } else{
                console.log("You lose!");
                computerScore++;
            }
            break;
    }
}

function playGame(playerChoice){
        let computerChoice = getComputerChoice();

        playRound(playerChoice, computerChoice);
        console.log(`current scoreboard: Player(${playerScore}) x Computer(${computerScore})`)

    if (playerScore == 5){
        console.log(`Yay! You won! Scores: ${playerScore} - ${computerScore}`);
    } else{
        console.log(`Aah, you lost! Scores: ${playerScore} - ${computerScore}`);
    }
}
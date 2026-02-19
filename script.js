let playerScore = 0;
let computerScore = 0;

// playGame();

function getComputerChoice(){
    const choices = ["paper", "rock", "scissors"];

    return choices[Math.floor(Math.random() * 3)];
}

// function getPlayerChoice(){
//     return window.prompt("Enter your choice between paper, rock, or scissors,").toLowerCase();
// }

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

function playGame(){
    while (playerScore < 5 && computerScore < 5){
        let playerChoice = getPlayerChoice();
        let computerChoice = getComputerChoice();

        playRound(playerChoice, computerChoice);
        console.log(`current scoreboard: Player(${playerScore}) x Computer(${computerScore})`)
    }

    if (playerScore == 5){
        console.log(`Yay! You won! Scores: ${playerScore} - ${computerScore}`);
    } else{
        console.log(`Aah, you lost! Scores: ${playerScore} - ${computerScore}`);
    }
}
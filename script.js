const choices = ["paper", "rock", "scissors"];

let playerScore = 0;
let computerScore = 0;

function getComputerChoice(){
    return choices[Math.floor(Math.random() * 3)];
}
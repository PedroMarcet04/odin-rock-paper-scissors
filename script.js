
const announcement = document.querySelector("#announcements")
const pScore = document.querySelector("#player-score > .score")
const cScore = document.querySelector("#computer-score > .score")

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3)
    switch (choice) {
        case 0:
            choice = "rock"
            break
        case 1:
            choice = "paper"
            break
        case 2:
            choice = "scissor"
            break
    }
    return choice
}

function playRound(playerChoice, computerChoice) {
    announcement.textContent = `Player choice: ${playerChoice}, Computer choice: ${computerChoice}`
    let result // -1 for computer win, 1 for human win, 0 for tie
    if (computerChoice == playerChoice) {
        result = 0
    } else if (computerChoice == "rock") {
        result = playerChoice=="paper"? 1 : -1
    } else if (computerChoice == "paper") {
        result = playerChoice=="scissor"? 1 : -1
    } else {
        result = playerChoice=="rock"? 1 : -1
    }
    switch (result) {
        case 0:
            break
        case 1:
            break
        case -1:
            break
    }
    return result
}

let computerScore = 0
let playerScore = 0

let done = false;

const buttonPress = function(button) {
    if (done) return;
    const result = playRound(button.id, getComputerChoice());
    switch (result) {
        case 1:
            playerScore++;
            pScore.textContent = playerScore;
            if (playerScore >= 5) {
                announcement.textContent = "Player wins!";
                done = true;
            }
            break
        case -1:
            computerScore++;
            cScore.textContent = computerScore;
            if (computerScore >= 5) {
                announcement.textContent = "Computer wins!";
                done = true;
            }
            break
        default:
            break
    }
}



const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", () => buttonPress(button));
});


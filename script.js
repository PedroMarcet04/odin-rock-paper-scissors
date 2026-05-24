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

const buttonPress = function(button) {
    const result = playRound(button.id, getComputerChoice());
    switch (result) {
        case 1:
            playerScore++
            break
        case -1:
            computerScore++
            break
        default:
            break
    }
    console.log(`p=${playerScore},c=${computerScore}`)
}



const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", () => buttonPress(button));
});


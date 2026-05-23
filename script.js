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

function getHumanChoice() {
    let choice = prompt("Choose (R/P/S):").toUpperCase()
    switch (choice) {
        case "R":
            choice = "rock"
            break
        case "P":
            choice = "paper"
            break
        case "S":
            choice = "scissor"
            break
    }
    return choice
}

function playGame() {
    function playRound() {
        const computerChoice = getComputerChoice()
        const humanChoice = getHumanChoice()
        let result // -1 for computer win, 1 for human win, 0 for tie
        if (computerChoice == humanChoice) {
            result = 0
        } else if (computerChoice == "rock") {
            result = humanChoice=="paper"? 1 : -1
        } else if (computerChoice == "paper") {
            result = humanChoice=="scissor"? 1 : -1
        } else {
            result = humanChoice=="rock"? 1 : -1
        }
        switch (result) {
            case 0:
                console.log(`Tie! Both human and computer chose ${computerChoice}`)
                break
            case 1:
                console.log(`Winner! Your ${humanChoice} beats the computer's ${computerChoice}`)
                break
            case -1:
                console.log(`Lost... Your ${humanChoice} loses to the computer's ${computerChoice}`)
                break
        }
        return result
    }
    let computerScore = 0
    let humanScore = 0

    for (i = 0; i < 5; i++) {
        console.log(`Current score: (human) ${humanScore} - ${computerScore} (computer)`)
        const result = playRound()
        switch (result) {
            case 1:
                humanScore++
                break
            case -1:
                computerScore++
                break
            default:
                break
        }
    }

    console.log(`Game over! Results: (human) ${humanScore} - ${computerScore} (computer)`)
}


playGame()


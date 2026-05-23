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

console.log(getHumanChoice())

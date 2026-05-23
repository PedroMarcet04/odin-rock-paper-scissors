function getComputerChoice() {
    const choice = Math.floor(Math.random() * 3);
    let ans;
    switch (choice) {
        case 0:
            ans = "rock";
            break;
        case 1:
            ans = "paper";
            break;
        case 2:
            ans = "scissor";
            break;
    }
    return ans;
}

console.log(getComputerChoice())
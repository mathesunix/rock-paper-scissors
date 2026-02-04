function getComputerChoice() {
    let randomNumber = Math.random();

    if (randomNumber == 0) {
        randomNumber = 0.1;
    }

    if (randomNumber <= 0.3) {
        return "rock";
    } else if (randomNumber <= 0.6) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    return prompt("Choose rock, paper os scissors!");
}
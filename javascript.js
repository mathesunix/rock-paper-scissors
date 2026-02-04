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

function playGame() {

    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();

        if (humanChoice == "rock") {
            if (computerChoice == "rock") {
                console.log("It's a tie!");
            } else if (computerChoice == "paper") {
                console.log("You lose! Paper beats rock");
                computerScore++;
            } else {
                console.log("You win! Rock beats scissors");
                humanScore++;
            }
        } else if (humanChoice == "paper") {
            if (computerChoice == "rock") {
                console.log("You win! Paper beats rock");
                humanScore++;
            } else if (computerChoice == "paper") {
                console.log("It's a tie!");
            } else {
                console.log("You lose! Scissors beats paper");
                computerScore++;
            }
        } else {
            if (computerChoice == "rock") {
                console.log("You lose! Rock beats scissors");
                computerScore++;
            } else if (computerChoice == "paper") {
                console.log("You win! Scissors beats paper");
                humanScore++;
            } else {
                console.log("It's a tie!");
            }
        }
    }

    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());

    if (humanScore == computerScore) {
        console.log("The game is over, it's a tie!");
    } else if (humanScore > computerScore) {
        console.log("The game is over, you win!");
    } else {
        console.log("The game is over, you lose!");
    }
}

playGame();
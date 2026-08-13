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

function playGame() {
    let rockButton = document.querySelector(".rockButton");
    let paperButton = document.querySelector(".paperButton");
    let scissorsButton = document.querySelector(".scissorsButton");

    let humanScoreText = document.querySelector(".humanScoreText");
    let computerScoreText = document.querySelector(".computerScoreText");

    let roundResultText = document.querySelector(".roundResultText");
    let gameResultText = document.querySelector(".gameResultText");

    let humanScore = 0;
    let computerScore = 0;
    let numberOfRounds = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice == "rock") {
            if (computerChoice == "rock") {
                roundResultText.textContent = "Round result: it's a tie!";
            } else if (computerChoice == "paper") {
                roundResultText.textContent =
                    "Round result: you lose! Paper beats rock";
                computerScore++;
                computerScoreText.textContent =
                    "Computer score: " + computerScore;
            } else {
                roundResultText.textContent =
                    "Round result: you win! Rock beats scissors";
                humanScore++;
                humanScoreText.textContent = "Your score: " + humanScore;
            }
        } else if (humanChoice == "paper") {
            if (computerChoice == "rock") {
                roundResultText.textContent =
                    "Round result: you win! Paper beats rock";
                humanScore++;
                humanScoreText.textContent = "Your score: " + humanScore;
            } else if (computerChoice == "paper") {
                roundResultText.textContent = "Round result: it's a tie!";
            } else {
                roundResultText.textContent =
                    "Round result: you lose! Scissors beats paper";
                computerScore++;
                computerScoreText.textContent =
                    "Computer score: " + computerScore;
            }
        } else {
            if (computerChoice == "rock") {
                roundResultText.textContent =
                    "Round result: you lose! Rock beats scissors";
                computerScore++;
                computerScoreText.textContent =
                    "Computer score: " + computerScore;
            } else if (computerChoice == "paper") {
                roundResultText.textContent =
                    "Round result: you win! Scissors beats paper";
                humanScore++;
                humanScoreText.textContent = "Your score: " + humanScore;
            } else {
                roundResultText.textContent = "Round result: it's a tie!";
            }
        }

        numberOfRounds++;
        gameResultText.textContent = "Game result: ";

        if (numberOfRounds >= 5) {
            if (humanScore == computerScore) {
                gameResultText.textContent =
                    "Game result: the game is over, it's a tie!";
            } else if (humanScore > computerScore) {
                gameResultText.textContent =
                    "Game result: the game is over, you win!";
            } else {
                gameResultText.textContent =
                    "Game result: the game is over, you lose!";
            }
        }
    }

    function resetScore() {
        if (numberOfRounds >= 5) {
            humanScoreText.textContent = "Your score: ";
            computerScoreText.textContent = "Computer score: ";

            humanScore = 0;
            computerScore = 0;
            numberOfRounds = 0;
        }
    }

    rockButton.addEventListener("click", () => {
        resetScore();
        playRound("rock", getComputerChoice());
    });

    paperButton.addEventListener("click", () => {
        resetScore();
        playRound("paper", getComputerChoice());
    });

    scissorsButton.addEventListener("click", () => {
        resetScore();
        playRound("scissors", getComputerChoice());
    });
}

playGame();

let userScore = 0;
let computerScore = 0;

// Computer randomly selects an option
function computerChoice() {

    const choices = ["rock", "paper", "scissors"];

    const randomIndex = Math.floor(Math.random() * 3);

    return choices[randomIndex];
}

// Main game function
function playGame(userChoice) {

    const computer = computerChoice();

    let result = "";

    // Display choices
    document.getElementById("user-choice").innerText =
        "Your Choice: " + userChoice;

    document.getElementById("computer-choice").innerText =
        "Computer Choice: " + computer;

    // Decide the winner
    if (userChoice === computer) {

        result = "It's a Draw! 🤝";

    } else if (
        (userChoice === "rock" && computer === "scissors") ||
        (userChoice === "paper" && computer === "rock") ||
        (userChoice === "scissors" && computer === "paper")
    ) {

        result = "You Win! 🎉";
        userScore++;

    } else {

        result = "Computer Wins! 🤖";
        computerScore++;
    }

    // Update result
    document.getElementById("result").innerText = result;

    // Update scores
    document.getElementById("user-score").innerText = userScore;

    document.getElementById("computer-score").innerText =
        computerScore;
}

// Restart the game
function restartGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("user-score").innerText = 0;

    document.getElementById("computer-score").innerText = 0;

    document.getElementById("user-choice").innerText =
        "Your Choice: -";

    document.getElementById("computer-choice").innerText =
        "Computer Choice: -";

    document.getElementById("result").innerText =
        "Make Your Move!";
}
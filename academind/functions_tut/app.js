const startGameBtn = document.getElementById("start-game-btn");

const SEL_ROCK = "ROCK";
const SEL_PAPER = "PAPER";
const SEL_SCISSORS = "SCISSORS";
const DEFAULT_USER_CHOICE = SEL_ROCK;
const RES_DRAW = "DRAW";
const RES_PLAYER_WINS = "PLAYER WINS";
const RES_COMPUTER_WINS = "COMPUTER_WINS";

let gameIsRunning = false;

const getPlayerChoice = function () {
  const selection = prompt(
    `${SEL_ROCK}, ${SEL_PAPER} or ${SEL_SCISSORS}?`,
    "",
  ).toUpperCase();
  if (selection != SEL_ROCK && selection != SEL_PAPER && selection != SEL_SCISSORS) {
    alert(`Invalid choice! We chose ${DEFAULT_USER_CHOICE} for you!`);
    return DEFAULT_USER_CHOICE; // return de la funcion, no del if
  }
  return selection;
};

const getComputerChoice = function () {
  const randomValue = Math.random(); // 0 <= randomValue < 1
  const oneToThree = randomValue * 3; // 0 <= oneToThree < 3
  console.log(`random: ${randomValue} | selector: ${oneToThree}`);
  if (oneToThree < 1) {
    return SEL_ROCK;
  } else if (oneToThree < 2) {
    return SEL_PAPER;
  } else {
    return SEL_SCISSORS;
  }
};

const getWinner = function (cChoice, pChoice) {
  if (cChoice === pChoice) {
    return RES_DRAW;
  } else if (
    (cChoice === SEL_ROCK && pChoice === SEL_PAPER) ||
    (cChoice === SEL_PAPER && pChoice === SEL_SCISSORS) ||
    (cChoice === SEL_SCISSORS && pChoice === SEL_ROCK)
  ) {
    return RES_PLAYER_WINS;
  } else {
    return RES_COMPUTER_WINS;
  }
};

startGameBtn.addEventListener("click", function () {
  // to avoid have simultaneos events triggering paralell games
  if (gameIsRunning) {
    console.log("game already running, dismissed event");
    return;
  }
  gameIsRunning = true;
  console.log("Game Starting...");
  const playerSelection = getPlayerChoice();
  const computerSelection = getComputerChoice();
  console.log(`Player: ${playerSelection} | Computer: ${computerSelection}`);
  const winner = getWinner(computerSelection, playerSelection);
  let message = `You picked ${playerSelection}, Computer picked ${computerSelection}. You `;
  if (winner === RES_DRAW) {
    message = message + "had a draw.";
  } else if (winner === RES_PLAYER_WINS) {
    message = message + "won. :-)";
  } else {
    message = message + "lost. :-(";
  }
  alert(message);
  console.log(`Game Result: ${winner}`);
  gameIsRunning = false;
});

// not related to game

const combine = (resultHandler, operation, ...numbers) => {
  const validateNumber = number => {
    return isNaN(number) ? 0 : number;
  }; // if it is not a number, returns 0, else returns the number
  // ...numbers (Rest operator) > takes several parameters and creates array

  let sum = 0;
  for (const num of numbers) {
    if (operation === 'ADD') {
      sum += validateNumber(num);
    } else {
      sum -= validateNumber(num);
    }
  }
  resultHandler(sum); // calls the function specified in this parameter > fn showResult in this example
};

const showResult = (messageText, result) => {
  alert(messageText + ' ' + result);
};

// bind, passes a value, but don't want to directly execute
combine(
  showResult.bind(this, 'The result after adding all numbers is:'),
  'ADD',
  1,
  5,
  'fdsa',
  -3,
  6,
  10
);
combine(
  showResult.bind(this, 'The result after adding all numbers is:'),
  'ADD',
  1,
  5,
  10,
  -3,
  6,
  10,
  25,
  88
);
combine(
  showResult.bind(this, 'The result after subtracting all numbers is:'),
  'SUBTRACT',
  1,
  10,
  15,
  20
);

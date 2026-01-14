// score localStorage nunchi read cheyyadam
let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};

updateScore();

// computer move
function getComputerMove() {
  const moves = ['rock', 'paper', 'scissors'];
  return moves[Math.floor(Math.random() * 3)];
}

// main game logic
function playGame(playerMove) {
  const computerMove = getComputerMove();
  let result = '';

  if (playerMove === computerMove) {
    result = 'Tie.';
    score.ties++;
  } else if (
    (playerMove === 'rock' && computerMove === 'scissors') ||
    (playerMove === 'paper' && computerMove === 'rock') ||
    (playerMove === 'scissors' && computerMove === 'paper')
  ) {
    result = 'You win.';
    score.wins++;
  } else {
    result = 'You lose.';
    score.losses++;
  }

  // localStorage lo save cheyyadam
  localStorage.setItem('score', JSON.stringify(score));

  document.getElementById('result').innerText = result;
  document.getElementById('youMove').innerText = playerMove;
  document.getElementById('computerMove').innerText = computerMove;

  updateScore();
}

// score display
function updateScore() {
  document.getElementById('score').innerText =
    `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

// reset button
function resetScore() {
  score = { wins: 0, losses: 0, ties: 0 };
  localStorage.removeItem('score');
  updateScore();
}

// auto play (optional)
let autoInterval;
function autoPlay() {
  if (autoInterval) {
    clearInterval(autoInterval);
    autoInterval = null;
    return;
  }
  autoInterval = setInterval(() => {
    const moves = ['rock', 'paper', 'scissors'];
    playGame(moves[Math.floor(Math.random() * 3)]);
  }, 1000);
}

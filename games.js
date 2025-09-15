<!-- Your Game Scripts -->
<script>
    //--rock paper scissor--//
    function play(userChoice) {
      const choices = ['rock', 'paper', 'scissors'];
      const computerChoice = choices[Math.floor(Math.random() * 3)];
      let result = '';

      if (userChoice === computerChoice) {
        result = "It's a tie!";
      } else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
      ) {
        result = `You win! ${capitalize(userChoice)} beats ${computerChoice}.`;
      } else {
        result = `You lose! ${capitalize(computerChoice)} beats ${userChoice}.`;
      }

      document.getElementById('rps-result').textContent = result;
    }

    function capitalize(str) {
      return str.charAt(0).toUpperCase() + str.slice(1);
    }

    //--tictactoe--//
    let board = ['', '', '', '', '', '', '', '', ''];
    let currentPlayer = 'X';
    let gameActive = true;

    const winCombos = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];

    const boardDiv = document.getElementById('board');
    const resultDiv = document.getElementById('ttt-result');

    function drawBoard() {
      boardDiv.innerHTML = '';
      board.forEach((val, idx) => {
        const cell = document.createElement('div');
        cell.textContent = val;
        cell.style.cssText = 'width:100px; height:100px; border:1px solid #333; font-size:2em; display:flex; align-items:center; justify-content:center; cursor:pointer;';
        cell.addEventListener('click', () => handleCellClick(idx));
        boardDiv.appendChild(cell);
      });
    }

    function handleCellClick(index) {
      if (!gameActive || board[index] !== '') return;

      board[index] = currentPlayer;
      drawBoard();

      if (checkWin(currentPlayer)) {
        resultDiv.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;
        return;
      }

      if (board.every(cell => cell !== '')) {
        resultDiv.textContent = "It's a tie!";
        gameActive = false;
        return;
      }

      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';

      if (currentPlayer === 'O') {
        setTimeout(computerMove, 500);
      }
    }

    function computerMove() {
      const emptyIndices = board.map((val, idx) => val === '' ? idx : null).filter(idx => idx !== null);
      const choice = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
      handleCellClick(choice);
    }

    function checkWin(player) {
      return winCombos.some(combo => combo.every(i => board[i] === player));
    }

    function resetBoard() {
      board = ['', '', '', '', '', '', '', '', ''];
      currentPlayer = 'X';
      gameActive = true;
      resultDiv.textContent = '';
      drawBoard();
    }

    drawBoard();
  </script>
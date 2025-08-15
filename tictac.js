document.addEventListener('DOMContentLoaded', () => {
    const cells = document.querySelectorAll('.cell');
    const statusMessage = document.getElementById('status-message');
    const restartButton = document.getElementById('restart-button');
    const gameBoard = document.getElementById('game-board');
    const vsAiButton = document.getElementById('vs-ai-button');
    const vsHumanButton = document.getElementById('vs-human-button');
    const gameModeSelection = document.getElementById('game-mode-selection');

    let currentPlayer = 'X';
    let boardState = ['', '', '', '', '', '', '', '', ''];
    let gameActive = true;
    let isAIopponent = true; 
    const humanPlayer = 'X';
    const aiPlayer = 'O';

    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    function startGame(vsAI) {
        isAIopponent = vsAI;
        gameModeSelection.style.display = 'none';
        gameBoard.style.display = 'grid';
        restartButton.style.display = 'block';
        handleRestartGame();
    }

    function handleCellClick(event) {
        const clickedCell = event.target;
        const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

        if (boardState[clickedCellIndex] !== '' || !gameActive || (isAIopponent && currentPlayer === aiPlayer)) {
            return;
        }

        makeMove(clickedCellIndex, currentPlayer);
        checkResult();

        if (gameActive) {
            if (isAIopponent) {
                setTimeout(aiMove, 500);
            } else {
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                statusMessage.textContent = `It's Player ${currentPlayer}'s turn`;
            }
        }
    }

    function makeMove(index, player) {
        boardState[index] = player;
        cells[index].textContent = player;
        cells[index].classList.add('occupied');
        cells[index].setAttribute('data-player', player);
    }

    function aiMove() {
        if (!gameActive) return;

        let move = getBestMove();
        if (move !== null) {
            makeMove(move, aiPlayer);
            checkResult();
            if (gameActive) {
                currentPlayer = humanPlayer;
                statusMessage.textContent = `It's Player ${currentPlayer}'s turn`;
            }
        }
    }

    function getBestMove() {
        
        for (let i = 0; i < winningConditions.length; i++) {
            const [a, b, c] = winningConditions[i];
            if (boardState[a] === aiPlayer && boardState[a] === boardState[b] && boardState[c] === '') return c;
            if (boardState[a] === aiPlayer && boardState[a] === boardState[c] && boardState[b] === '') return b;
            if (boardState[b] === aiPlayer && boardState[b] === boardState[c] && boardState[a] === '') return a;
        }
        for (let i = 0; i < winningConditions.length; i++) {
            const [a, b, c] = winningConditions[i];
            if (boardState[a] === humanPlayer && boardState[a] === boardState[b] && boardState[c] === '') return c;
            if (boardState[a] === humanPlayer && boardState[a] === boardState[c] && boardState[b] === '') return b;
            if (boardState[b] === humanPlayer && boardState[b] === boardState[c] && boardState[a] === '') return a;
        }
        if (boardState[4] === '') return 4;
        const corners = [0, 2, 6, 8];
        const availableCorners = corners.filter(index => boardState[index] === '');
        if (availableCorners.length > 0) return availableCorners[Math.floor(Math.random() * availableCorners.length)];
        const emptyCells = boardState.map((cell, index) => cell === '' ? index : null).filter(index => index !== null);
        if (emptyCells.length > 0) return emptyCells[Math.floor(Math.random() * emptyCells.length)];
        return null;
    }

    function checkResult() {
        let roundWon = false;
        for (let i = 0; i < winningConditions.length; i++) {
            const winCondition = winningConditions[i];
            const a = boardState[winCondition[0]];
            const b = boardState[winCondition[1]];
            const c = boardState[winCondition[2]];

            if (a === '' || b === '' || c === '') {
                continue;
            }
            if (a === b && b === c) {
                roundWon = true;
                break;
            }
        }

        if (roundWon) {
            statusMessage.textContent = `Player ${currentPlayer} has won!`;
            gameActive = false;
            return;
        }

        let roundDraw = !boardState.includes('');
        if (roundDraw) {
            statusMessage.textContent = 'Game is a draw!';
            gameActive = false;
        }
    }

    function handleRestartGame() {
        gameActive = true;
        currentPlayer = humanPlayer;
        boardState = ['', '', '', '', '', '', '', '', ''];
        statusMessage.textContent = `It's Player X's turn`;
        cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('occupied');
        });
    }

    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    restartButton.addEventListener('click', handleRestartGame);
    vsAiButton.addEventListener('click', () => startGame(true));
    vsHumanButton.addEventListener('click', () => startGame(false));
});
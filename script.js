// ==========================================
// GAMEBOARD
// ==========================================

const Gameboard = (() => {

    const board = [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
    ];


    function getBoard() {
        return board;
    }


    function placeMark(index, mark) {

        // Jika kotak sudah terisi,
        // jangan izinkan pemain mengisinya lagi.

        if (board[index] !== "") {
            return false;
        }

        board[index] = mark;

        return true;
    }


    function reset() {
        board.fill("");
    }


    return {
        getBoard,
        placeMark,
        reset
    };

})();


// ==========================================
// PLAYER
// ==========================================

function Player(name, mark) {

    return {
        name,
        mark
    };

}


// ==========================================
// GAME
// ==========================================

const Game = (() => {

    let player1;
    let player2;

    let activePlayer;

    let gameOver = false;

    let gameStarted = false;


    // Semua kemungkinan kemenangan

    const winningCombinations = [

        // Horizontal
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        // Vertical
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        // Diagonal
        [0, 4, 8],
        [2, 4, 6]

    ];


    // ==========================================
    // START GAME
    // ==========================================

    function startGame(player1Name, player2Name) {

        player1 = Player(
            player1Name,
            "X"
        );

        player2 = Player(
            player2Name,
            "O"
        );


        activePlayer = player1;

        gameOver = false;

        gameStarted = true;


        Gameboard.reset();
    }


    // ==========================================
    // SWITCH PLAYER
    // ==========================================

    function switchPlayer() {

        activePlayer =
            activePlayer === player1
                ? player2
                : player1;

    }


    // ==========================================
    // CHECK WINNER
    // ==========================================

    function checkWinner() {

        const board = Gameboard.getBoard();


        return winningCombinations.some(
            (combination) => {

                const [a, b, c] =
                    combination;


                return (
                    board[a] !== "" &&

                    board[a] === board[b] &&

                    board[a] === board[c]
                );

            }
        );

    }


    // ==========================================
    // CHECK TIE
    // ==========================================

    function checkTie() {

        const board =
            Gameboard.getBoard();


        return board.every(
            (cell) => cell !== ""
        );

    }


    // ==========================================
    // PLAY ROUND
    // ==========================================

    function playRound(index) {

        // Game belum dimulai
        // atau game sudah selesai

        if (!gameStarted || gameOver) {
            return null;
        }


        // Coba menaruh mark

        const moveSuccessful =
            Gameboard.placeMark(
                index,
                activePlayer.mark
            );


        // Jika kotak sudah terisi

        if (!moveSuccessful) {
            return null;
        }


        // Cek apakah menang

        if (checkWinner()) {

            gameOver = true;

            return {
                result: "win",
                player: activePlayer
            };

        }


        // Cek apakah seri

        if (checkTie()) {

            gameOver = true;

            return {
                result: "tie",
                player: null
            };

        }


        // Kalau belum selesai,
        // ganti pemain

        switchPlayer();


        return {
            result: "continue",
            player: activePlayer
        };

    }


    // ==========================================
    // RESTART
    // ==========================================

    function restart() {

        Gameboard.reset();

        activePlayer = player1;

        gameOver = false;

        gameStarted = true;

    }


    // ==========================================
    // GET ACTIVE PLAYER
    // ==========================================

    function getActivePlayer() {

        return activePlayer;

    }


    // ==========================================
    // CHECK GAME OVER
    // ==========================================

    function isGameOver() {

        return gameOver;

    }


    // ==========================================
    // CHECK GAME STARTED
    // ==========================================

    function isGameStarted() {

        return gameStarted;

    }


    // ==========================================
    // PUBLIC API
    // ==========================================

    return {

        startGame,

        playRound,

        restart,

        getActivePlayer,

        isGameOver,

        isGameStarted

    };

})();


// ==========================================
// DISPLAY CONTROLLER
// ==========================================

const displayController = (() => {


    // ==========================================
    // DOM ELEMENTS
    // ==========================================

    const gameboardElement =
        document.querySelector(
            ".gameboard"
        );


    const turnDisplay =
        document.querySelector(
            "#turn-display"
        );


    const resultDisplay =
        document.querySelector(
            "#result-display"
        );


    const startButton =
        document.querySelector(
            "#start-button"
        );


    const restartButton =
        document.querySelector(
            "#restart-button"
        );


    const player1Input =
        document.querySelector(
            "#player1"
        );


    const player2Input =
        document.querySelector(
            "#player2"
        );


    // ==========================================
    // RENDER GAMEBOARD
    // ==========================================

    function render() {

        const board =
            Gameboard.getBoard();


        // Bersihkan board terlebih dahulu

        gameboardElement.innerHTML = "";


        // Buat 9 cell berdasarkan array board

        board.forEach(
            (cell, index) => {

                const cellElement =
                    document.createElement(
                        "div"
                    );


                cellElement.classList.add(
                    "cell"
                );


                cellElement.textContent =
                    cell;


                cellElement.dataset.index =
                    index;


                gameboardElement.appendChild(
                    cellElement
                );

            }
        );

    }


    // ==========================================
    // UPDATE TURN DISPLAY
    // ==========================================

    function updateTurnDisplay() {

        const activePlayer =
            Game.getActivePlayer();


        if (!activePlayer) {

            turnDisplay.textContent = "";

            return;
        }


        turnDisplay.textContent =
            `${activePlayer.name}'s turn (${activePlayer.mark})`;

    }


    // ==========================================
    // SHOW RESULT
    // ==========================================

    function showResult(message) {

        resultDisplay.textContent =
            message;

    }


    // ==========================================
    // CLEAR RESULT
    // ==========================================

    function clearResult() {

        resultDisplay.textContent = "";

    }


    // ==========================================
    // HANDLE CELL CLICK
    // ==========================================

    function handleCellClick(event) {

        const index =
            Number(
                event.target.dataset.index
            );


        const result =
            Game.playRound(index);


        // Klik tidak valid
        // atau game belum dimulai

        if (!result) {
            return;
        }


        // Render ulang board

        render();


        // ======================================
        // WIN
        // ======================================

        if (result.result === "win") {

            showResult(
                `${result.player.name} wins!`
            );

            return;
        }


        // ======================================
        // TIE
        // ======================================

        if (result.result === "tie") {

            showResult(
                "It's a tie!"
            );

            return;
        }


        // ======================================
        // CONTINUE
        // ======================================

        updateTurnDisplay();

    }


    // ==========================================
    // START BUTTON
    // ==========================================

    startButton.addEventListener(
        "click",
        () => {

            const player1Name =
                player1Input.value.trim()
                || "Player 1";


            const player2Name =
                player2Input.value.trim()
                || "Player 2";


            Game.startGame(
                player1Name,
                player2Name
            );


            clearResult();

            render();

            updateTurnDisplay();

        }
    );


    // ==========================================
    // RESTART BUTTON
    // ==========================================

    restartButton.addEventListener(
        "click",
        () => {

            // Kalau belum pernah start,
            // jangan melakukan apa-apa.

            if (!Game.isGameStarted()) {
                return;
            }


            Game.restart();


            clearResult();

            render();

            updateTurnDisplay();

        }
    );


    // ==========================================
    // GAMEBOARD CLICK
    // ==========================================

    gameboardElement.addEventListener(
        "click",
        handleCellClick
    );


    // ==========================================
    // PUBLIC API
    // ==========================================

    return {

        render,

        updateTurnDisplay

    };

})();


// ==========================================
// INITIAL RENDER
// ==========================================

displayController.render();

console.log(
    document.querySelectorAll(".cell").length
);
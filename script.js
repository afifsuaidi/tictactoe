const Gameboard = (()=>{
    const board = ["", "", "", "", "", "", "", "", ""];

    return{
        getBoard(){
            return board;
        },

        placeMark(index, mark){
            if (board[index]===""){
                board[index] = mark;
            }
        },

        reset(){
            board.fill("");
        }
    };
})();

function Player(name,mark){
    return{
        name,
        mark
    };
}

const Game = (()=>{
    const player1 = Player("Player 1","X");
    const player2 = Player("Player 2","O");

    let activePlayer = player1;
    let gameOver = false;

    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    function switchPlayer(){
        activePlayer = activePlayer === player1 ? player2 : player1;
    }

    function checkWinner(){
        const board = Gameboard.getBoard();

        return winningCombinations.some((combination)=>{
            const [a,b,c] = combination;

            return(
                board[a] !== "" &&
                board[a] === board[b] &&
                board[a] === board[c]
            );
        });
    }

    function checkTie(){
        const board = Gameboard.getBoard();

        return board.every((cell)=>cell!=="");
    }

    

    function playRound(index){
        if(gameOver){
            return;
        }

        Gameboard.placeMark(index, activePlayer.mark);

        if(checkWinner()){
            console.log(`${activePlayer.name} wins!`);
            gameOver = true;
            return;
        }

        if(checkTie()){
            console.log("It's a tie!");
            gameOver = true;
            return;
        }

        switchPlayer();
    }

    function restart(){
        Gameboard.reset();

        activePlayer = player1;
        gameOver = false;
    }

    return{
        playRound,
        restart
    };
})();

Game.restart();

Game.playRound(0);
Game.playRound(3);
Game.playRound(1);
Game.playRound(4);
Game.playRound(2);
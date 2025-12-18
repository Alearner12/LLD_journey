// Tic Tac Toe Game Design

enum Player {
    X = 'X',
    O = 'O'
}

enum GameStatus {
    IN_PROGRESS = 'IN_PROGRESS',
    X_WON = 'X_WON',
    O_WON = 'O_WON',
    DRAW = 'DRAW'
}

class Board {
    private cells: (Player | null)[][];
    private size: number;

    constructor(size: number = 3) {
        this.size = size;
        this.cells = Array(size).fill(null).map(() => Array(size).fill(null));
    }

    makeMove(row: number, col: number, player: Player): boolean {
        if (row < 0 || row >= this.size || col < 0 || col >= this.size) {
            console.log('Invalid position!');
            return false;
        }

        if (this.cells[row][col] !== null) {
            console.log('Cell already occupied!');
            return false;
        }

        this.cells[row][col] = player;
        return true;
    }

    getCell(row: number, col: number): Player | null {
        return this.cells[row][col];
    }

    isFull(): boolean {
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                if (this.cells[i][j] === null) {
                    return false;
                }
            }
        }
        return true;
    }

    checkWinner(): Player | null {
        // Check rows
        for (let i = 0; i < this.size; i++) {
            if (this.cells[i][0] !== null && 
                this.cells[i].every(cell => cell === this.cells[i][0])) {
                return this.cells[i][0];
            }
        }

        // Check columns
        for (let j = 0; j < this.size; j++) {
            if (this.cells[0][j] !== null && 
                this.cells.every(row => row[j] === this.cells[0][j])) {
                return this.cells[0][j];
            }
        }

        // Check main diagonal
        if (this.cells[0][0] !== null && 
            this.cells.every((row, i) => row[i] === this.cells[0][0])) {
            return this.cells[0][0];
        }

        // Check anti-diagonal
        if (this.cells[0][this.size - 1] !== null && 
            this.cells.every((row, i) => row[this.size - 1 - i] === this.cells[0][this.size - 1])) {
            return this.cells[0][this.size - 1];
        }

        return null;
    }

    display(): void {
        console.log('\nCurrent Board:');
        for (let i = 0; i < this.size; i++) {
            const row = this.cells[i].map(cell => cell || ' ').join(' | ');
            console.log(row);
            if (i < this.size - 1) {
                console.log('-'.repeat(this.size * 4 - 1));
            }
        }
        console.log('');
    }

    reset(): void {
        this.cells = Array(this.size).fill(null).map(() => Array(this.size).fill(null));
    }
}

class Move {
    constructor(
        public row: number,
        public col: number,
        public player: Player
    ) {}
}

class TicTacToeGame {
    private board: Board;
    private currentPlayer: Player;
    private status: GameStatus;
    private moveHistory: Move[];

    constructor(size: number = 3) {
        this.board = new Board(size);
        this.currentPlayer = Player.X;
        this.status = GameStatus.IN_PROGRESS;
        this.moveHistory = [];
    }

    makeMove(row: number, col: number): boolean {
        if (this.status !== GameStatus.IN_PROGRESS) {
            console.log('Game is already over!');
            return false;
        }

        if (!this.board.makeMove(row, col, this.currentPlayer)) {
            return false;
        }

        this.moveHistory.push(new Move(row, col, this.currentPlayer));
        console.log(`Player ${this.currentPlayer} made a move at (${row}, ${col})`);
        
        this.board.display();
        this.checkGameStatus();

        if (this.status === GameStatus.IN_PROGRESS) {
            this.switchPlayer();
        }

        return true;
    }

    private checkGameStatus(): void {
        const winner = this.board.checkWinner();
        
        if (winner === Player.X) {
            this.status = GameStatus.X_WON;
            console.log('🎉 Player X wins!');
        } else if (winner === Player.O) {
            this.status = GameStatus.O_WON;
            console.log('🎉 Player O wins!');
        } else if (this.board.isFull()) {
            this.status = GameStatus.DRAW;
            console.log('Game ended in a draw!');
        }
    }

    private switchPlayer(): void {
        this.currentPlayer = this.currentPlayer === Player.X ? Player.O : Player.X;
        console.log(`Current player: ${this.currentPlayer}`);
    }

    getCurrentPlayer(): Player {
        return this.currentPlayer;
    }

    getStatus(): GameStatus {
        return this.status;
    }

    reset(): void {
        this.board.reset();
        this.currentPlayer = Player.X;
        this.status = GameStatus.IN_PROGRESS;
        this.moveHistory = [];
        console.log('Game reset!');
    }

    displayMoveHistory(): void {
        console.log('\nMove History:');
        this.moveHistory.forEach((move, index) => {
            console.log(`${index + 1}. Player ${move.player} -> (${move.row}, ${move.col})`);
        });
    }
}

// Usage Example
console.log('=== Tic Tac Toe Game ===\n');

const game = new TicTacToeGame(3);

// Simulate a game
game.makeMove(0, 0); // X
game.makeMove(0, 1); // O
game.makeMove(1, 1); // X
game.makeMove(0, 2); // O
game.makeMove(2, 2); // X wins (diagonal)

game.displayMoveHistory();

console.log('\n=== Starting New Game ===');
game.reset();

// Another game
game.makeMove(0, 0); // X
game.makeMove(1, 1); // O
game.makeMove(0, 1); // X
game.makeMove(1, 0); // O
game.makeMove(0, 2); // X wins (row)

export { Player, GameStatus, Board, TicTacToeGame, Move };

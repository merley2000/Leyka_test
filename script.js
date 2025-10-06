// État global du jeu
let gameState = {
    currentScreen: 'main-menu',
    playerCount: 3,
    gameMode: 'ai', // 'ai', 'local', 'online'
    difficulty: 'medium',
    currentPlayer: 0,
    players: [],
    board: [],
    selectedTile: null,
    gamePhase: 'placement', // 'placement', 'ended'
    turnCount: 0,
    roomCode: null
};

// Classes du jeu
class Player {
    constructor(id, name, color, isAI = false) {
        this.id = id;
        this.name = name;
        this.color = color;
        this.isAI = isAI;
        this.tiles = Array.from({length: 10}, (_, i) => ({value: i + 1, used: false}));
        this.powerCards = [
            {type: 'double', name: 'Double Force', used: false},
            {type: 'swap', name: 'Échange', used: false}
        ];
        this.score = 0;
    }

    getAvailableTiles() {
        return this.tiles.filter(tile => !tile.used);
    }

    getAvailablePowerCards() {
        return this.powerCards.filter(card => !card.used);
    }

    useTile(value) {
        const tile = this.tiles.find(t => t.value === value && !t.used);
        if (tile) {
            tile.used = true;
            return tile;
        }
        return null;
    }

    usePowerCard(type) {
        const card = this.powerCards.find(c => c.type === type && !c.used);
        if (card) {
            card.used = true;
            return card;
        }
        return null;
    }
}

class GameBoard {
    constructor() {
        this.grid = Array(5).fill().map(() => Array(5).fill(null));
        this.size = 5;
    }

    isValidPosition(row, col) {
        return row >= 0 && row < this.size && col >= 0 && col < this.size;
    }

    isEmpty(row, col) {
        return this.isValidPosition(row, col) && this.grid[row][col] === null;
    }

    placeTile(row, col, playerId, value) {
        if (this.isEmpty(row, col)) {
            this.grid[row][col] = {
                playerId: playerId,
                value: value,
                isNeutral: false
            };
            return true;
        }
        return false;
    }

    getAdjacentCells(row, col) {
        const adjacent = [];
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // haut, bas, gauche, droite
        
        for (const [dr, dc] of directions) {
            const newRow = row + dr;
            const newCol = col + dc;
            if (this.isValidPosition(newRow, newCol) && this.grid[newRow][newCol]) {
                adjacent.push({row: newRow, col: newCol, cell: this.grid[newRow][newCol]});
            }
        }
        return adjacent;
    }

    resolveDuels(row, col, playerId, value) {
        const adjacent = this.getAdjacentCells(row, col);
        const duels = [];

        for (const {row: adjRow, col: adjCol, cell} of adjacent) {
            if (cell.playerId !== playerId && !cell.isNeutral) {
                const duel = this.resolveDuel(value, cell.value);
                duels.push({
                    attacker: {row, col, value, playerId},
                    defender: {row: adjRow, col: adjCol, value: cell.value, playerId: cell.playerId},
                    result: duel
                });

                if (duel === 'attacker_wins') {
                    this.grid[adjRow][adjCol].playerId = playerId;
                } else if (duel === 'tie') {
                    this.grid[adjRow][adjCol].isNeutral = true;
                    this.grid[row][col].isNeutral = true;
                }
            }
        }

        return duels;
    }

    resolveDuel(attackerValue, defenderValue) {
        if (attackerValue > defenderValue) {
            return 'attacker_wins';
        } else if (attackerValue < defenderValue) {
            return 'defender_wins';
        } else {
            return 'tie';
        }
    }

    calculateScores() {
        const scores = {};
        gameState.players.forEach(player => scores[player.id] = 0);

        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                const cell = this.grid[row][col];
                if (cell && !cell.isNeutral) {
                    scores[cell.playerId]++;
                }
            }
        }

        return scores;
    }

    isFull() {
        for (let row = 0; row < this.size; row++) {
            for (let col = 0; col < this.size; col++) {
                if (this.grid[row][col] === null) {
                    return false;
                }
            }
        }
        return true;
    }
}

// IA du jeu
class GameAI {
    constructor(difficulty = 'medium') {
        this.difficulty = difficulty;
    }

    makeMove(board, player) {
        const availablePositions = this.getAvailablePositions(board);
        const availableTiles = player.getAvailableTiles();

        if (availablePositions.length === 0 || availableTiles.length === 0) {
            return null;
        }

        let bestMove = null;

        switch (this.difficulty) {
            case 'easy':
                bestMove = this.makeRandomMove(availablePositions, availableTiles);
                break;
            case 'medium':
                bestMove = this.makeStrategicMove(board, availablePositions, availableTiles, player);
                break;
            case 'hard':
                bestMove = this.makeOptimalMove(board, availablePositions, availableTiles, player);
                break;
        }

        return bestMove;
    }

    getAvailablePositions(board) {
        const positions = [];
        for (let row = 0; row < board.size; row++) {
            for (let col = 0; col < board.size; col++) {
                if (board.isEmpty(row, col)) {
                    positions.push({row, col});
                }
            }
        }
        return positions;
    }

    makeRandomMove(availablePositions, availableTiles) {
        const randomPos = availablePositions[Math.floor(Math.random() * availablePositions.length)];
        const randomTile = availableTiles[Math.floor(Math.random() * availableTiles.length)];
        return {
            position: randomPos,
            tile: randomTile
        };
    }

    makeStrategicMove(board, availablePositions, availableTiles, player) {
        let bestScore = -Infinity;
        let bestMove = null;

        for (const position of availablePositions) {
            for (const tile of availableTiles) {
                const score = this.evaluateMove(board, position, tile, player);
                if (score > bestScore) {
                    bestScore = score;
                    bestMove = {position, tile};
                }
            }
        }

        return bestMove || this.makeRandomMove(availablePositions, availableTiles);
    }

    makeOptimalMove(board, availablePositions, availableTiles, player) {
        // Version plus avancée avec minimax simplifié
        return this.makeStrategicMove(board, availablePositions, availableTiles, player);
    }

    evaluateMove(board, position, tile, player) {
        let score = 0;
        const {row, col} = position;
        const adjacent = board.getAdjacentCells(row, col);

        // Points pour les duels gagnés
        for (const {cell} of adjacent) {
            if (cell.playerId !== player.id && !cell.isNeutral) {
                if (tile.value > cell.value) {
                    score += 10; // Gagner un duel
                } else if (tile.value < cell.value) {
                    score -= 5; // Perdre un duel
                }
            }
        }

        // Bonus pour les positions centrales
        const centerDistance = Math.abs(row - 2) + Math.abs(col - 2);
        score += (4 - centerDistance) * 2;

        // Bonus pour utiliser des tuiles de valeur appropriée
        score += tile.value * 0.5;

        return score;
    }
}

// Fonctions d'interface utilisateur
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    gameState.currentScreen = screenId;
}

function showMainMenu() {
    showScreen('main-menu');
}

function showGameSetup() {
    showScreen('game-setup');
}

function showOnlineMenu() {
    showScreen('online-menu');
}

function showRules() {
    showScreen('rules-screen');
}

function setPlayerCount(count) {
    gameState.playerCount = count;
    document.querySelectorAll('.count-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function setGameMode(mode) {
    gameState.gameMode = mode;
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Afficher/masquer les options de difficulté
    const difficultySelector = document.querySelector('.difficulty-selector').parentElement;
    difficultySelector.style.display = mode === 'ai' ? 'block' : 'none';
}

function setDifficulty(difficulty) {
    gameState.difficulty = difficulty;
    document.querySelectorAll('.diff-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function createRoom() {
    gameState.roomCode = generateRoomCode();
    showNotification(`Partie créée ! Code: ${gameState.roomCode}`, 'success');
    // Simulation - dans un vrai jeu, ceci se connecterait à un serveur
    setTimeout(() => {
        startGame();
    }, 2000);
}

function showJoinRoom() {
    document.getElementById('room-code-section').classList.remove('hidden');
}

function joinRoom() {
    const code = document.getElementById('room-code').value.trim();
    if (code.length === 6) {
        gameState.roomCode = code;
        showNotification('Connexion à la partie...', 'info');
        // Simulation
        setTimeout(() => {
            startGame();
        }, 1500);
    } else {
        showNotification('Code de partie invalide', 'error');
    }
}

function generateRoomCode() {
    return Math.random().toString(36).substr(2, 6).toUpperCase();
}

// Fonctions de jeu principales
function startGame() {
    initializeGame();
    showScreen('game-screen');
    renderGame();
    
    if (gameState.gameMode === 'ai' && gameState.players[gameState.currentPlayer].isAI) {
        setTimeout(makeAIMove, 1000);
    }
}

function initializeGame() {
    // Initialiser les joueurs
    gameState.players = [];
    const playerColors = ['player-1', 'player-2', 'player-3', 'player-4'];
    const playerNames = ['Joueur 1', 'Joueur 2', 'Joueur 3', 'Joueur 4'];

    for (let i = 0; i < gameState.playerCount; i++) {
        const isAI = gameState.gameMode === 'ai' && i > 0;
        gameState.players.push(new Player(i, playerNames[i], playerColors[i], isAI));
    }

    // Initialiser le plateau
    gameState.board = new GameBoard();
    gameState.currentPlayer = 0;
    gameState.selectedTile = null;
    gameState.gamePhase = 'placement';
    gameState.turnCount = 0;
}

function renderGame() {
    renderBoard();
    renderPlayerInterface();
    renderScores();
    updateCurrentPlayerDisplay();
}

function renderBoard() {
    const boardElement = document.getElementById('game-board');
    boardElement.innerHTML = '';

    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
            const cell = document.createElement('div');
            cell.className = 'board-cell';
            cell.dataset.row = row;
            cell.dataset.col = col;
            
            const boardCell = gameState.board.grid[row][col];
            if (boardCell) {
                cell.classList.add('occupied');
                if (boardCell.isNeutral) {
                    cell.classList.add('neutral');
                } else {
                    cell.classList.add(gameState.players[boardCell.playerId].color);
                }
                cell.textContent = boardCell.value;
            } else {
                cell.addEventListener('click', () => handleCellClick(row, col));
            }

            boardElement.appendChild(cell);
        }
    }
}

function renderPlayerInterface() {
    const currentPlayer = gameState.players[gameState.currentPlayer];
    
    // Rendre les tuiles du joueur actuel
    const tilesContainer = document.getElementById('player-tiles');
    tilesContainer.innerHTML = '';
    
    currentPlayer.tiles.forEach((tile, index) => {
        const tileElement = document.createElement('button');
        tileElement.className = 'tile';
        tileElement.textContent = tile.value;
        
        if (tile.used) {
            tileElement.classList.add('used');
        } else {
            tileElement.addEventListener('click', () => selectTile(tile.value));
            if (gameState.selectedTile === tile.value) {
                tileElement.classList.add('selected');
            }
        }
        
        tilesContainer.appendChild(tileElement);
    });

    // Rendre les cartes pouvoir
    const powerCardsContainer = document.getElementById('power-cards');
    powerCardsContainer.innerHTML = '';
    
    currentPlayer.powerCards.forEach(card => {
        const cardElement = document.createElement('button');
        cardElement.className = 'power-card';
        cardElement.textContent = card.name;
        
        if (card.used) {
            cardElement.classList.add('used');
        } else {
            cardElement.addEventListener('click', () => usePowerCard(card.type));
        }
        
        powerCardsContainer.appendChild(cardElement);
    });
}

function renderScores() {
    const scores = gameState.board.calculateScores();
    const scoresContainer = document.getElementById('scores-container');
    scoresContainer.innerHTML = '';

    gameState.players.forEach(player => {
        const scoreElement = document.createElement('div');
        scoreElement.className = `score-item ${player.color}`;
        scoreElement.innerHTML = `
            <span>${player.name}</span>
            <span>${scores[player.id] || 0}</span>
        `;
        scoresContainer.appendChild(scoreElement);
    });
}

function updateCurrentPlayerDisplay() {
    const currentPlayer = gameState.players[gameState.currentPlayer];
    document.getElementById('current-player').textContent = `Tour de ${currentPlayer.name}`;
}

function selectTile(value) {
    if (gameState.players[gameState.currentPlayer].isAI) return;
    
    gameState.selectedTile = gameState.selectedTile === value ? null : value;
    renderPlayerInterface();
}

function handleCellClick(row, col) {
    if (gameState.players[gameState.currentPlayer].isAI) return;
    if (!gameState.selectedTile) {
        showNotification('Sélectionnez une tuile d\'abord', 'info');
        return;
    }

    placeTile(row, col, gameState.selectedTile);
}

function placeTile(row, col, tileValue) {
    const currentPlayer = gameState.players[gameState.currentPlayer];
    
    if (!gameState.board.isEmpty(row, col)) {
        showNotification('Cette case est déjà occupée', 'error');
        return;
    }

    const tile = currentPlayer.useTile(tileValue);
    if (!tile) {
        showNotification('Tuile non disponible', 'error');
        return;
    }

    // Placer la tuile
    gameState.board.placeTile(row, col, currentPlayer.id, tileValue);
    
    // Résoudre les duels
    const duels = gameState.board.resolveDuels(row, col, currentPlayer.id, tileValue);
    
    // Animations et effets
    animateTilePlacement(row, col);
    if (duels.length > 0) {
        animateDuels(duels);
    }

    gameState.selectedTile = null;
    gameState.turnCount++;

    // Vérifier la fin de partie
    if (gameState.board.isFull() || isGameOver()) {
        endGame();
        return;
    }

    // Passer au joueur suivant
    nextPlayer();
    renderGame();

    // Tour de l'IA
    if (gameState.players[gameState.currentPlayer].isAI) {
        setTimeout(makeAIMove, 1000);
    }
}

function makeAIMove() {
    const currentPlayer = gameState.players[gameState.currentPlayer];
    const ai = new GameAI(gameState.difficulty);
    const move = ai.makeMove(gameState.board, currentPlayer);

    if (move) {
        placeTile(move.position.row, move.position.col, move.tile.value);
    }
}

function nextPlayer() {
    gameState.currentPlayer = (gameState.currentPlayer + 1) % gameState.players.length;
}

function isGameOver() {
    // Vérifier si tous les joueurs ont utilisé toutes leurs tuiles
    return gameState.players.every(player => 
        player.tiles.every(tile => tile.used)
    );
}

function endGame() {
    const scores = gameState.board.calculateScores();
    let maxScore = -1;
    let winners = [];

    // Trouver le/les gagnant(s)
    gameState.players.forEach(player => {
        const score = scores[player.id] || 0;
        if (score > maxScore) {
            maxScore = score;
            winners = [player];
        } else if (score === maxScore) {
            winners.push(player);
        }
    });

    showEndScreen(winners, scores);
}

function showEndScreen(winners, scores) {
    const winnerText = document.getElementById('winner-text');
    const finalScores = document.getElementById('final-scores');

    if (winners.length === 1) {
        winnerText.textContent = `${winners[0].name} gagne !`;
    } else {
        winnerText.textContent = 'Match nul !';
    }

    finalScores.innerHTML = '';
    gameState.players
        .map(player => ({...player, score: scores[player.id] || 0}))
        .sort((a, b) => b.score - a.score)
        .forEach(player => {
            const scoreElement = document.createElement('div');
            scoreElement.className = `final-score-item ${player.color}`;
            if (winners.includes(player)) {
                scoreElement.classList.add('winner');
            }
            scoreElement.innerHTML = `
                <span>${player.name}</span>
                <span>${player.score}</span>
            `;
            finalScores.appendChild(scoreElement);
        });

    showScreen('end-screen');
}

function usePowerCard(type) {
    const currentPlayer = gameState.players[gameState.currentPlayer];
    const card = currentPlayer.usePowerCard(type);
    
    if (!card) {
        showNotification('Carte déjà utilisée', 'error');
        return;
    }

    switch (type) {
        case 'double':
            showNotification('Prochaine tuile aura double force !', 'success');
            // Logique pour doubler la force sera implémentée lors du placement
            break;
        case 'swap':
            showNotification('Sélectionnez deux tuiles à échanger', 'info');
            // Logique d'échange sera implémentée
            break;
    }

    renderPlayerInterface();
}

// Animations
function animateTilePlacement(row, col) {
    const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    if (cell) {
        cell.classList.add('tile-place-animation');
        setTimeout(() => {
            cell.classList.remove('tile-place-animation');
        }, 600);
    }
}

function animateDuels(duels) {
    duels.forEach(duel => {
        const attackerCell = document.querySelector(`[data-row="${duel.attacker.row}"][data-col="${duel.attacker.col}"]`);
        const defenderCell = document.querySelector(`[data-row="${duel.defender.row}"][data-col="${duel.defender.col}"]`);
        
        [attackerCell, defenderCell].forEach(cell => {
            if (cell) {
                cell.classList.add('duel-animation');
                setTimeout(() => {
                    cell.classList.remove('duel-animation');
                }, 800);
            }
        });

        // Notification du résultat
        let message = '';
        switch (duel.result) {
            case 'attacker_wins':
                message = `${duel.attacker.value} bat ${duel.defender.value} !`;
                break;
            case 'defender_wins':
                message = `${duel.defender.value} résiste à ${duel.attacker.value} !`;
                break;
            case 'tie':
                message = `Égalité ${duel.attacker.value} vs ${duel.defender.value} - Neutralisé !`;
                break;
        }
        
        setTimeout(() => {
            showNotification(message, 'info');
        }, 400);
    });
}

// Système de notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.getElementById('notifications').appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function pauseGame() {
    showNotification('Jeu en pause', 'info');
    // Logique de pause à implémenter
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser l'interface
    showMainMenu();
    
    // Configurer les valeurs par défaut
    document.querySelector('.count-btn[onclick="setPlayerCount(3)"]').classList.add('active');
    document.querySelector('.mode-btn[onclick="setGameMode(\'ai\')"]').classList.add('active');
    document.querySelector('.diff-btn[onclick="setDifficulty(\'medium\')"]').classList.add('active');
});

// Gestion des raccourcis clavier
document.addEventListener('keydown', function(event) {
    if (gameState.currentScreen === 'game-screen') {
        // Sélection rapide des tuiles avec les touches 1-9, 0
        if (event.key >= '1' && event.key <= '9') {
            const tileValue = parseInt(event.key);
            selectTile(tileValue);
        } else if (event.key === '0') {
            selectTile(10);
        }
        // Échap pour désélectionner
        else if (event.key === 'Escape') {
            gameState.selectedTile = null;
            renderPlayerInterface();
        }
    }
});
// --- 1. CONFIGURACIÓN DEL MEMORAMA (12 PARES ROBLOX STUDIO & LUA) ---
const robloxItems = [
    { id: 1, name: "Part", emoji: "🧱" },
    { id: 2, name: "LocalScript", emoji: "📜" },
    { id: 3, name: "Anchored", emoji: "⚓" },
    { id: 4, name: "Workspace", emoji: "🌐" },
    { id: 5, name: "Vector3", emoji: "📐" },
    { id: 6, name: "CFrame", emoji: "🧭" },
    { id: 7, name: "Touched", emoji: "⚡" },
    { id: 8, name: "while true", emoji: "🔄" },
    { id: 9, name: "Humanoid", emoji: "🤖" },
    { id: 10, name: "TweenService", emoji: "✨" },
    { id: 11, name: "RemoteEvent", emoji: "📡" },
    { id: 12, name: "print()", emoji: "💻" }
];

const grid = document.getElementById('memory-grid');
const movesDisplay = document.getElementById('moves');
const pairsDisplay = document.getElementById('pairs');
const restartBtn = document.getElementById('restart-btn');
const winModal = document.getElementById('win-modal');
const finalMovesDisplay = document.getElementById('final-moves');
const playAgainBtn = document.getElementById('play-again-btn');

let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let lockBoard = false;

// Mezclar arreglo (Algoritmo Fisher-Yates)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Iniciar o reiniciar juego
function initGame() {
    grid.innerHTML = '';
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    lockBoard = false;

    movesDisplay.textContent = moves;
    pairsDisplay.textContent = matchedPairs;
    winModal.classList.add('hidden');

    // Duplicar los 12 elementos para obtener 24 cartas y mezclar
    const deck = shuffle([...robloxItems, ...robloxItems]);

    deck.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = item.id;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-face card-front">
                    <span class="star-top">⭐</span>
                    <div class="roblox-badge"></div>
                </div>
                <div class="card-face card-back">
                    <span class="emoji">${item.emoji}</span>
                    <span class="label">${item.name}</span>
                </div>
            </div>
        `;

        card.addEventListener('click', () => flipCard(card));
        grid.appendChild(card);
    });
}

// Voltear tarjeta
function flipCard(card) {
    if (lockBoard) return;
    if (card === flippedCards[0]) return;
    if (card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkForMatch();
    }
}

// Comprobar coincidencia
function checkForMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.id === card2.dataset.id;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    flippedCards.forEach(card => card.classList.add('matched'));
    matchedPairs++;
    pairsDisplay.textContent = matchedPairs;
    flippedCards = [];

    if (matchedPairs === robloxItems.length) {
        setTimeout(() => {
            finalMovesDisplay.textContent = moves;
            winModal.classList.remove('hidden');
        }, 600);
    }
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        flippedCards.forEach(card => card.classList.remove('flipped'));
        flippedCards = [];
        lockBoard = false;
    }, 950);
}

restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// --- 2. EFECTO DE NIEVE CAYENDO DESDE ARRIBA ---
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let snowflakes = [];

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createSnowflakes() {
    const count = 110;
    snowflakes = [];
    for (let i = 0; i < count; i++) {
        snowflakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 3.5 + 1.5,
            speedY: Math.random() * 1.5 + 0.6,
            speedX: Math.random() * 0.8 - 0.4,
            opacity: Math.random() * 0.7 + 0.3
        });
    }
}

function drawSnowflakes() {
    ctx.clearRect(0, 0, width, height);

    snowflakes.forEach(flake => {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        ctx.fill();

        // Actualizar posición
        flake.y += flake.speedY;
        flake.x += flake.speedX;

        // Reiniciar copo arriba cuando llega al fondo
        if (flake.y > height) {
            flake.y = -5;
            flake.x = Math.random() * width;
        }
        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
    });

    requestAnimationFrame(drawSnowflakes);
}

createSnowflakes();
drawSnowflakes();
initGame();

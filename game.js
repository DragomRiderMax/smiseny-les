// ==========================================
// 1. NASTAVENÍ FIREBASE (Sem vlož svůj klíč)
// ==========================================
const firebaseConfig = {
    databaseURL: "https://smiseny-les-default-rtdb.europe-west1.firebasedatabase.app"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// ==========================================
// 2. DEFINICE TVÝCH KARET
// ==========================================
function buildDeck(includeAlps) {
    let cards = [];

    // Základní stromy
    const baseTrees = [
        { file: "borovice x7.png", count: 7 },
        { file: "briza x10.png", count: 10 },
        { file: "buk x10.png", count: 10 },
        { file: "dub x7.png", count: 7 },
        { file: "javor x6.png", count: 6 },
        { file: "jedle x6.png", count: 6 },
        { file: "kastan x11.png", count: 11 },
        { file: "lipa x9.png", count: 9 }
    ];

    baseTrees.forEach(t => {
        for (let i = 0; i < t.count; i++) cards.push(t.file);
    });

    // Základní dělené karty (c70 až c161)
    for (let i = 70; i <= 161; i++) {
        cards.push(`c${i}.png`);
    }

    // Rozšíření Alpy
    if (includeAlps) {
        for (let i = 0; i < 7; i++) {
            cards.push("borovice L x7.png");
            cards.push("modrin x7.png");
        }
        for (let i = 15; i <= 36; i++) {
            cards.push(`a${i}.png`);
        }
    }

    // Zamíchání hlavního balíčku
    shuffle(cards);

    // Rozdání 6 karet každému hráči ještě před vložením zimy (podle pravidel)
    const p1Hand = cards.splice(0, 6);
    const p2Hand = cards.splice(0, 6);

    // Vložení 3 karet zimy do spodní třetiny balíčku
    const third = Math.floor(cards.length / 3);
    const bottomThird = cards.splice(cards.length - third, third);
    bottomThird.push("zima x3.png", "zima x3.png", "zima x3.png");
    shuffle(bottomThird);
    cards = cards.concat(bottomThird);

    return { deck: cards, p1Hand, p2Hand };
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// ==========================================
// 3. STAV HRY A MULTIPLAYER
// ==========================================
let roomRef = null;
let myRole = null; // "p1" nebo "p2"
let selectedCardIndex = null;
let gameState = null;

// UI prvky
const lobby = document.getElementById("lobby");
const gameBoard = document.getElementById("gameBoard");
const previewBox = document.getElementById("cardPreview");
const previewImg = document.getElementById("previewImg");

// Založení hry
document.getElementById("createBtn").onclick = () => {
    const name = document.getElementById("playerName").value.trim() || "Hráč 1";
    const room = document.getElementById("roomCode").value.trim().toLowerCase();
    const includeAlps = document.getElementById("includeAlps").checked;

    if (!room) return alert("Zadej kód místnosti!");

    myRole = "p1";
    const initial = buildDeck(includeAlps);

    const newState = {
        includeAlps,
        deck: initial.deck,
        clearing: [],
        winterCount: 0,
        p1: { name, hand: initial.p1Hand, forest: [], cave: 0 },
        p2: { name: "Čekám na soupeře...", hand: initial.p2Hand, forest: [], cave: 0 }
    };

    roomRef = db.ref("rooms/" + room);
    roomRef.set(newState).then(() => startListening(room));
};

// Připojení ke hře
document.getElementById("joinBtn").onclick = () => {
    const name = document.getElementById("playerName").value.trim() || "Hráč 2";
    const room = document.getElementById("roomCode").value.trim().toLowerCase();

    if (!room) return alert("Zadej kód místnosti!");

    myRole = "p2";
    roomRef = db.ref("rooms/" + room);
    roomRef.once("value", snap => {
        if (!snap.exists()) return alert("Místnost neexistuje!");
        roomRef.child("p2/name").set(name);
        startListening(room);
    });
};

function startListening(room) {
    lobby.classList.add("hidden");
    gameBoard.classList.remove("hidden");
    document.getElementById("displayRoom").textContent = room;

    roomRef.on("value", snap => {
        gameState = snap.val();
        if (gameState) renderGame();
    });
}

// ==========================================
// 4. HERNÍ AKCE
// ==========================================
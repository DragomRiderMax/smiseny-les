// ==========================================
// 1. NASTAVENÍ FIREBASE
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

    // Základní hra - stromy
    const baseTrees = [
        { file: "buk x10.png", count: 10 },
        { file: "briza x10.png", count: 10 },
        { file: "dub x7.png", count: 7 },
        { file: "borovice x7.png", count: 7 },
        { file: "javor x6.png", count: 6 },
        { file: "kastan x11.png", count: 11 },
        { file: "lipa x9.png", count: 9 },
        { file: "jedle x6.png", count: 6 }
    ];
    baseTrees.forEach(t => {
        for (let i = 0; i < t.count; i++) cards.push(t.file);
    });

    // Základní hra - dělené karty (c70 až c161)
    for (let i = 70; i <= 161; i++) {
        cards.push(`c${i}.png`);
    }

    // Rozšíření Alpy (modřín + borovice L + a15 až a36)
    if (includeAlps) {
        for (let i = 0; i < 7; i++) cards.push("modrin x7.png");
        for (let i = 0; i < 7; i++) cards.push("borovice L x7.png");
        for (let i = 15; i <= 36; i++) cards.push(`a${i}.png`);
    }

    // Zamíchání hlavního balíčku (Fisher-Yates)
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    // Rozdání 6 karet každému hráči
    const p1Hand = cards.splice(0, 6);
    const p2Hand = cards.splice(0, 6);

    // Spodní třetina balíčku:
    // 1. Vezmeme spodní třetinu a zamícháme do ní 2 karty Zima
    const thirdSize = Math.floor(cards.length / 3);
    const bottomThird = cards.splice(0, thirdSize);
    bottomThird.push("zima x3.png", "zima x3.png");
    for (let i = bottomThird.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bottomThird[i], bottomThird[j]] = [bottomThird[j], bottomThird[i]];
    }

    // 2. Třetí kartu Zima dáme přesně na vršek spodní třetiny (za bottomThird)
    cards = [...bottomThird, "zima x3.png", ...cards];

    return { deck: cards, p1Hand, p2Hand };
}

// ==========================================
// 3. STAV HRY, HISTORIE (ZPĚT) A SYNCHRONIZACE
// ==========================================
let roomCode = "";
let myRole = "p1";
let gameState = null;
let selectedHandIndex = null;
let undoHistory = []; // Paměť až 3 posledních kroků

const lobbyEl = document.getElementById("lobby");
const boardEl = document.getElementById("gameBoard");
const previewEl = document.getElementById("cardPreview");
const previewImg = document.getElementById("previewImg");
const previewTreeContainer = document.getElementById("previewTreeContainer");

// Uložení snímku stavu před provedením akce (pro tlačítko Zpět)
function pushUndoState() {
    if (!gameState) return;
    undoHistory.push(JSON.parse(JSON.stringify(gameState)));
    if (undoHistory.length > 3) {
        undoHistory.shift();
    }
    updateUndoButton();
}

function updateUndoButton() {
    const undoBtn = document.getElementById("undoBtn");
    if (!undoBtn) return;
    undoBtn.textContent = `↩ Zpět (${undoHistory.length}/3)`;
    undoBtn.disabled = undoHistory.length === 0;
}

// Náhled jednotlivé karty (ruka / mýtina)
function attachPreview(el, filename) {
    el.addEventListener("mouseenter", () => {
        previewTreeContainer.classList.add("hidden");
        previewTreeContainer.innerHTML = "";
        previewImg.src = `karty/${encodeURIComponent(filename)}`;
        previewImg.classList.remove("hidden");
        previewEl.classList.remove("hidden");
    });
    el.addEventListener("mouseleave", () => {
        previewEl.classList.add("hidden");
    });
}

// Náhled celého ekosystému stromu vlevo (když má strom u sebe alespoň 1 kartu)
function attachTreeEcosystemPreview(slotEl, treeSlot) {
    const topCount = (treeSlot.top || []).length;
    const bottomCount = (treeSlot.bottom || []).length;
    const leftCount = (treeSlot.left || []).length;
    const rightCount = (treeSlot.right || []).length;
    const totalAttached = topCount + bottomCount + leftCount + rightCount;

    // Pokud je to jen holý strom bez karet okolo, stačí klasický náhled karty
    if (totalAttached === 0) {
        attachPreview(slotEl, treeSlot.tree);
        return;
    }

    slotEl.addEventListener("mouseenter", () => {
        previewImg.classList.add("hidden");
        previewTreeContainer.innerHTML = "";

        // Vytvoříme čistou kopii celého stromu s kartami okolo (bez ovládacích šipek)
        const clone = buildTreeSlotElement(treeSlot, false, false);
        const rawW = parseFloat(clone.style.width);
        const rawH = parseFloat(clone.style.height);

        // Automatické měřítko, aby se celý ekosystém pohodlně vešel na obrazovku
        const maxH = window.innerHeight * 0.82;
        const maxW = window.innerWidth * 0.42;
        const scale = Math.min(1.85, maxH / rawH, maxW / rawW);

        clone.style.transform = `scale(${scale.toFixed(2)})`;
        previewTreeContainer.style.width = `${Math.ceil(rawW * scale)}px`;
        previewTreeContainer.style.height = `${Math.ceil(rawH * scale)}px`;

        previewTreeContainer.appendChild(clone);
        previewTreeContainer.classList.remove("hidden");
        previewEl.classList.remove("hidden");
    });

    slotEl.addEventListener("mouseleave", () => {
        previewEl.classList.add("hidden");
        previewTreeContainer.classList.add("hidden");
        previewTreeContainer.innerHTML = "";
    });
}

// Založit novou hru (hráč 1)
document.getElementById("createBtn").addEventListener("click", () => {
    const name = document.getElementById("playerName").value.trim() || "Hráč 1";
    roomCode = document.getElementById("roomCode").value.trim().toLowerCase();
    if (!roomCode) return alert("Zadej kód místnosti!");

    myRole = "p1";
    undoHistory = [];
    updateUndoButton();
    const includeAlps = document.getElementById("includeAlps").checked;
    const initial = buildDeck(includeAlps);

    const newState = {
        includeAlps: includeAlps,
        winterCount: 0,
        deck: initial.deck,
        clearing: [],
        p1: { name: name, hand: initial.p1Hand, forest: [], cave: 0 },
        p2: { name: "Soupeř", hand: initial.p2Hand, forest: [], cave: 0 }
    };

    db.ref("rooms/" + roomCode).set(newState).then(() => {
        enterGame();
    });
});

// Připojit se ke hře (hráč 2)
document.getElementById("joinBtn").addEventListener("click", () => {
    const name = document.getElementById("playerName").value.trim() || "Hráč 2";
    roomCode = document.getElementById("roomCode").value.trim().toLowerCase();
    if (!roomCode) return alert("Zadej kód místnosti!");

    myRole = "p2";
    undoHistory = [];
    updateUndoButton();
    db.

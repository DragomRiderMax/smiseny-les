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
// 3. STAV HRY A SÍŤOVÁ SYNCHRONIZACE
// ==========================================
let roomCode = "";
let myRole = "p1";
let gameState = null;
let selectedHandIndex = null;

const lobbyEl = document.getElementById("lobby");
const boardEl = document.getElementById("gameBoard");
const previewEl = document.getElementById("cardPreview");
const previewImg = document.getElementById("previewImg");

// Náhled karty při najetí myší
function attachPreview(el, filename) {
    el.addEventListener("mouseenter", () => {
        previewImg.src = `karty/${encodeURIComponent(filename)}`;
        previewEl.classList.remove("hidden");
    });
    el.addEventListener("mouseleave", () => {
        previewEl.classList.add("hidden");
    });
}

// Založit novou hru (hráč 1)
document.getElementById("createBtn").addEventListener("click", () => {
    const name = document.getElementById("playerName").value.trim() || "Hráč 1";
    roomCode = document.getElementById("roomCode").value.trim().toLowerCase();
    if (!roomCode) return alert("Zadej kód místnosti!");

    myRole = "p1";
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
    db.ref("rooms/" + roomCode + "/p2/name").set(name).then(() => {
        enterGame();
    });
});

function enterGame() {
    lobbyEl.classList.add("hidden");
    boardEl.classList.remove("hidden");
    document.getElementById("displayRoom").textContent = roomCode;
    startListening();
}

function startListening() {
    db.ref("rooms/" + roomCode).on("value", (snapshot) => {
        const data = snapshot.val();
        if (!data) return;
        gameState = {
            includeAlps: data.includeAlps || false,
            winterCount: data.winterCount || 0,
            deck: data.deck || [],
            clearing: data.clearing || [],
            p1: {
                name: data.p1?.name || "Hráč 1",
                hand: data.p1?.hand || [],
                forest: data.p1?.forest || [],
                cave: data.p1?.cave || 0
            },
            p2: {
                name: data.p2?.name || "Hráč 2",
                hand: data.p2?.hand || [],
                forest: data.p2?.forest || [],
                cave: data.p2?.cave || 0
            }
        };
        renderGame();
    });
}

function saveState() {
    db.ref("rooms/" + roomCode).set(gameState);
}

// ==========================================
// 4. VYKRESLENÍ STOLU A INTERAKCE
// ==========================================
function renderGame() {
    if (!gameState) return;
    const me = gameState[myRole];
    const oppRole = myRole === "p1" ? "p2" : "p1";
    const opp = gameState[oppRole];

    // Ukazatel Zimy
    const winterEl = document.getElementById("winterAlert");
    if (gameState.winterCount > 0) {
        winterEl.classList.remove("hidden");
        if (gameState.winterCount >= 3) {
            winterEl.classList.add("game-over");
            winterEl.textContent = "❄️ ZIMA 3/3 – KONEC HRY!";
        } else {
            winterEl.classList.remove("game-over");
            winterEl.textContent = `❄️ ZIMA: ${gameState.winterCount}/3`;
        }
    } else {
        winterEl.classList.add("hidden");
    }

    // Jména hráčů
    document.getElementById("myNameDisplay").textContent = `Tvůj les (${me.name})`;
    document.getElementById("opponentName").textContent = opp.name;
    document.getElementById("opponentHandCount").textContent = opp.hand.length;
    document.getElementById("opponentCaveCount").textContent = opp.cave;

    // Dobírací balíček
    document.getElementById("deckCount").textContent = gameState.deck.length;

    // Mýtina
    const clearingEl = document.getElementById("clearingCards");
    clearingEl.innerHTML = "";
    document.getElementById("clearingCount").textContent = gameState.clearing.length;
    gameState.clearing.forEach((cardFile, idx) => {
        const img = document.createElement("img");
        img.src = `karty/${encodeURIComponent(cardFile)}`;
        img.className = "card-img";
        img.title = "Klikni pro dobrání z mýtiny do ruky";
        attachPreview(img, cardFile);
        img.addEventListener("click", () => {
            if (me.hand.length >= 10) return alert("Máš plnou ruku (max 10 karet)!");
            const taken = gameState.clearing.splice(idx, 1)[0];
            me.hand.push(taken);
            selectedHandIndex = null;
            saveState();
        });
        clearingEl.appendChild(img);
    });

    // Ruka hráče
    const handEl = document.getElementById("myHand");
    handEl.innerHTML = "";
    document.getElementById("myHandCount").textContent = me.hand.length;
    me.hand.forEach((cardFile, idx) => {
        const img = document.createElement("img");
        img.src = `karty/${encodeURIComponent(cardFile)}`;
        img.className = "card-img" + (selectedHandIndex === idx ? " selected" : "");
        attachPreview(img, cardFile);
        img.addEventListener("click", () => {
            selectedHandIndex = (selectedHandIndex === idx) ? null : idx;
            renderGame();
        });
        handEl.appendChild(img);
    });

    // Tlačítka pro vybranou kartu
    const hasSel = selectedHandIndex !== null && me.hand[selectedHandIndex] !== undefined;
    document.getElementById("playTreeBtn").disabled = !hasSel;
    document.getElementById("discardToClearingBtn").disabled = !hasSel;
    document.getElementById("addToCaveBtn").disabled = !hasSel;
    document.getElementById("myCaveCount").textContent = me.cave;

    // Vykreslení obou lesů
    renderForest(document.getElementById("myForest"), me.forest, true);
    renderForest(document.getElementById("opponentForest"), opp.forest, false);
}

function renderForest(container, forestArray, isMine) {
    container.innerHTML = "";
    forestArray.forEach((treeSlot) => {
        const slotEl = document.createElement("div");
        slotEl.className = "tree-slot";

        // 4 strany kolem stromu
        const sides = ["top", "bottom", "left", "right"];
        sides.forEach(side => {
            const sideDiv = document.createElement("div");
            sideDiv.className = `side-${side}`;
            const cardsOnSide = treeSlot[side] || [];
            cardsOnSide.forEach(cFile => {
                const cImg = document.createElement("img");
                cImg.src = `karty/${encodeURIComponent(cFile)}`;
                cImg.className = "card-img";
                attachPreview(cImg, cFile);
                sideDiv.appendChild(cImg);
            });
            slotEl.appendChild(sideDiv);
        });

        // Středový strom
        const treeImg = document.createElement("img");
        treeImg.src = `karty/${encodeURIComponent(treeSlot.tree)}`;
        treeImg.className = "card-img tree-center";
        attachPreview(treeImg, treeSlot.tree);

        // Pokud je to můj les a mám vybranou kartu v ruce, zobrazím tlačítka pro zasunutí
        if (isMine && selectedHandIndex !== null) {
            const controls = document.createElement("div");
            controls.className = "attach-controls";
            controls.innerHTML = `
                <button class="btn-top" data-side="top">▲</button>
                <button class="btn-left" data-side="left">◀</button>
                <button class="btn-right" data-side="right">▶</button>
                <button class="btn-bottom" data-side="bottom">▼</button>
            `;
            controls.querySelectorAll("button").forEach(btn => {
                btn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const side = btn.getAttribute("data-side");
                    const me = gameState[myRole];
                    const card = me.hand.splice(selectedHandIndex, 1)[0];
                    if (!treeSlot[side]) treeSlot[side] = [];
                    treeSlot[side].push(card);
                    selectedHandIndex = null;
                    saveState();
                });
            });
            slotEl.appendChild(controls);
        }

        slotEl.appendChild(treeImg);
        container.appendChild(slotEl);
    });
}

// ==========================================
// 5. AKČNÍ TLAČÍTKA
// ==========================================

// Dobrat z balíčku (včetně automatického vyhodnocení karet Zima)
document.getElementById("drawDeck").addEventListener("click", () => {
    if (!gameState || gameState.deck.length === 0) return alert("Balíček je prázdný!");
    if (gameState.winterCount >= 3) return alert("Už přišla třetí Zima, hra skončila!");
    const me = gameState[myRole];
    if (me.hand.length >= 10) return alert("Máš plnou ruku (max 10 karet)!");

    while (gameState.deck.length > 0) {
        const card = gameState.deck.pop();
        if (card === "zima x3.png") {
            gameState.winterCount += 1;
            if (gameState.winterCount >= 3) {
                selectedHandIndex = null;
                saveState();
                alert("❄️ Vyšla 3. karta ZIMA! Hra okamžitě končí, spočítejte body!");
                return;
            } else {
                alert(`❄️ Vyšla karta ZIMA (${gameState.winterCount}/3)! Dobíráš další kartu.`);
            }
        } else {
            me.hand.push(card);
            break;
        }
    }

    selectedHandIndex = null;
    saveState();
});

// Zasadit vybranou kartu jako nový strom (nebo sazenici)
document.getElementById("playTreeBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    const me = gameState[myRole];
    const card = me.hand.splice(selectedHandIndex, 1)[0];
    me.forest.push({ tree: card, top: [], bottom: [], left: [], right: [] });
    selectedHandIndex = null;
    saveState();
});

// Odložit kartu na mýtinu
document.getElementById("discardToClearingBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    const me = gameState[myRole];
    const card = me.hand.splice(selectedHandIndex, 1)[0];
    gameState.clearing.push(card);
    selectedHandIndex = null;
    saveState();
});

// Dát kartu do jeskyně
document.getElementById("addToCaveBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    const me = gameState[myRole];
    me.hand.splice(selectedHandIndex, 1);
    me.cave += 1;
    selectedHandIndex = null;
    saveState();
});

// Vymazat mýtinu (při 10+ kartách)
document.getElementById("clearClearingBtn").addEventListener("click", () => {
    if (!gameState) return;
    gameState.clearing = [];
    saveState();
});

// Nové rozdání
document.getElementById("newGameBtn").addEventListener("click", () => {
    if (!gameState) return;
    if (!confirm("Opravdu zamíchat všechny karty a rozdat znovu?")) return;
    const initial = buildDeck(gameState.includeAlps);
    gameState.winterCount = 0;
    gameState.deck = initial.deck;
    gameState.clearing = [];
    gameState.p1.hand = initial.p1Hand;
    gameState.p1.forest = [];
    gameState.p1.cave = 0;
    gameState.p2.hand = initial.p2Hand;
    gameState.p2.forest = [];
    gameState.p2.cave = 0;
    selectedHandIndex = null;
    saveState();
});// ==========================================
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
// 3. STAV HRY A SÍŤOVÁ SYNCHRONIZACE
// ==========================================
let roomCode = "";
let myRole = "p1"; // p1 nebo p2
let gameState = null;
let selectedHandIndex = null;

const lobbyEl = document.getElementById("lobby");
const boardEl = document.getElementById("gameBoard");
const previewEl = document.getElementById("cardPreview");
const previewImg = document.getElementById("previewImg");

// Náhled karty při najetí myší
function attachPreview(el, filename) {
    el.addEventListener("mouseenter", () => {
        previewImg.src = `karty/${encodeURIComponent(filename)}`;
        previewEl.classList.remove("hidden");
    });
    el.addEventListener("mouseleave", () => {
        previewEl.classList.add("hidden");
    });
}

// Založit novou hru (hráč 1)
document.getElementById("createBtn").addEventListener("click", () => {
    const name = document.getElementById("playerName").value.trim() || "Hráč 1";
    roomCode = document.getElementById("roomCode").value.trim().toLowerCase();
    if (!roomCode) return alert("Zadej kód místnosti!");

    myRole = "p1";
    const includeAlps = document.getElementById("includeAlps").checked;
    const initial = buildDeck(includeAlps);

    const newState = {
        includeAlps: includeAlps,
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
    db.ref("rooms/" + roomCode + "/p2/name").set(name).then(() => {
        enterGame();
    });
});

function enterGame() {
    lobbyEl.classList.add("hidden");
    boardEl.classList.remove("hidden");
    document.getElementById("displayRoom").textContent = roomCode;
    startListening();
}

function startListening() {
    db.ref("rooms/" + roomCode).on("value", (snapshot) => {
        const data = snapshot.val();
        if (!data) return;
        gameState = {
            includeAlps: data.includeAlps || false,
            deck: data.deck || [],
            clearing: data.clearing || [],
            p1: {
                name: data.p1?.name || "Hráč 1",
                hand: data.p1?.hand || [],
                forest: data.p1?.forest || [],
                cave: data.p1?.cave || 0
            },
            p2: {
                name: data.p2?.name || "Hráč 2",
                hand: data.p2?.hand || [],
                forest: data.p2?.forest || [],
                cave: data.p2?.cave || 0
            }
        };
        renderGame();
    });
}

function saveState() {
    db.ref("rooms/" + roomCode).set(gameState);
}

// ==========================================
// 4. VYKRESLENÍ STOLU A INTERAKCE
// ==========================================
function renderGame() {
    if (!gameState) return;
    const me = gameState[myRole];
    const oppRole = myRole === "p1" ? "p2" : "p1";
    const opp = gameState[oppRole];

    // Jména hráčů
    document.getElementById("myNameDisplay").textContent = `Tvůj les (${me.name})`;
    document.getElementById("opponentName").textContent = opp.name;
    document.getElementById("opponentHandCount").textContent = opp.hand.length;
    document.getElementById("opponentCaveCount").textContent = opp.cave;

    // Dobírací balíček
    document.getElementById("deckCount").textContent = gameState.deck.length;

    // Mýtina
    const clearingEl = document.getElementById("clearingCards");
    clearingEl.innerHTML = "";
    document.getElementById("clearingCount").textContent = gameState.clearing.length;
    gameState.clearing.forEach((cardFile, idx) => {
        const img = document.createElement("img");
        img.src = `karty/${encodeURIComponent(cardFile)}`;
        img.className = "card-img";
        img.title = "Klikni pro dobrání z mýtiny do ruky";
        attachPreview(img, cardFile);
        img.addEventListener("click", () => {
            if (me.hand.length >= 10) return alert("Máš plnou ruku (max 10 karet)!");
            const taken = gameState.clearing.splice(idx, 1)[0];
            me.hand.push(taken);
            selectedHandIndex = null;
            saveState();
        });
        clearingEl.appendChild(img);
    });

    // Ruka hráče
    const handEl = document.getElementById("myHand");
    handEl.innerHTML = "";
    document.getElementById("myHandCount").textContent = me.hand.length;
    me.hand.forEach((cardFile, idx) => {
        const img = document.createElement("img");
        img.src = `karty/${encodeURIComponent(cardFile)}`;
        img.className = "card-img" + (selectedHandIndex === idx ? " selected" : "");
        attachPreview(img, cardFile);
        img.addEventListener("click", () => {
            selectedHandIndex = (selectedHandIndex === idx) ? null : idx;
            renderGame();
        });
        handEl.appendChild(img);
    });

    // Tlačítka pro vybranou kartu
    const hasSel = selectedHandIndex !== null && me.hand[selectedHandIndex] !== undefined;
    document.getElementById("playTreeBtn").disabled = !hasSel;
    document.getElementById("discardToClearingBtn").disabled = !hasSel;
    document.getElementById("addToCaveBtn").disabled = !hasSel;
    document.getElementById("myCaveCount").textContent = me.cave;

    // Vykreslení obou lesů
    renderForest(document.getElementById("myForest"), me.forest, true);
    renderForest(document.getElementById("opponentForest"), opp.forest, false);
}

function renderForest(container, forestArray, isMine) {
    container.innerHTML = "";
    forestArray.forEach((treeSlot) => {
        const slotEl = document.createElement("div");
        slotEl.className = "tree-slot";

        // 4 strany kolem stromu
        const sides = ["top", "bottom", "left", "right"];
        sides.forEach(side => {
            const sideDiv = document.createElement("div");
            sideDiv.className = `side-${side}`;
            const cardsOnSide = treeSlot[side] || [];
            cardsOnSide.forEach(cFile => {
                const cImg = document.createElement("img");
                cImg.src = `karty/${encodeURIComponent(cFile)}`;
                cImg.className = "card-img";
                attachPreview(cImg, cFile);
                sideDiv.appendChild(cImg);
            });
            slotEl.appendChild(sideDiv);
        });

        // Středový strom
        const treeImg = document.createElement("img");
        treeImg.src = `karty/${encodeURIComponent(treeSlot.tree)}`;
        treeImg.className = "card-img tree-center";
        attachPreview(treeImg, treeSlot.tree);

        // Pokud je to můj les a mám vybranou kartu v ruce, zobrazím tlačítka pro zasunutí
        if (isMine && selectedHandIndex !== null) {
            const controls = document.createElement("div");
            controls.className = "attach-controls";
            controls.innerHTML = `
                <button class="btn-top" data-side="top">▲</button>
                <button class="btn-left" data-side="left">◀</button>
                <button class="btn-right" data-side="right">▶</button>
                <button class="btn-bottom" data-side="bottom">▼</button>
            `;
            controls.querySelectorAll("button").forEach(btn => {
                btn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const side = btn.getAttribute("data-side");
                    const me = gameState[myRole];
                    const card = me.hand.splice(selectedHandIndex, 1)[0];
                    if (!treeSlot[side]) treeSlot[side] = [];
                    treeSlot[side].push(card);
                    selectedHandIndex = null;
                    saveState();
                });
            });
            slotEl.appendChild(controls);
        }

        slotEl.appendChild(treeImg);
        container.appendChild(slotEl);
    });
}

// ==========================================
// 5. AKČNÍ TLAČÍTKA
// ==========================================

// Dobrat z balíčku
document.getElementById("drawDeck").addEventListener("click", () => {
    if (!gameState || gameState.deck.length === 0) return alert("Balíček je prázdný!");
    const me = gameState[myRole];
    if (me.hand.length >= 10) return alert("Máš plnou ruku (max 10 karet)!");
    const card = gameState.deck.pop();
    me.hand.push(card);
    selectedHandIndex = null;
    saveState();
});

// Zasadit vybranou kartu jako nový strom (nebo sazenici)
document.getElementById("playTreeBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    const me = gameState[myRole];
    const card = me.hand.splice(selectedHandIndex, 1)[0];
    me.forest.push({ tree: card, top: [], bottom: [], left: [], right: [] });
    selectedHandIndex = null;
    saveState();
});

// Odložit kartu na mýtinu
document.getElementById("discardToClearingBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    const me = gameState[myRole];
    const card = me.hand.splice(selectedHandIndex, 1)[0];
    gameState.clearing.push(card);
    selectedHandIndex = null;
    saveState();
});

// Dát kartu do jeskyně
document.getElementById("addToCaveBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    const me = gameState[myRole];
    me.hand.splice(selectedHandIndex, 1);
    me.cave += 1;
    selectedHandIndex = null;
saveState();
});

// Vymazat mýtinu (při 10+ kartách)
document.getElementById("clearClearingBtn").addEventListener("click", () => {
    if (!gameState) return;
    gameState.clearing = [];
    saveState();
});

// Nové rozdání
document.getElementById("newGameBtn").addEventListener("click", () => {
    if (!gameState) return;
    if (!confirm("Opravdu zamíchat všechny karty a rozdat znovu?")) return;
    const initial = buildDeck(gameState.includeAlps);
    gameState.deck = initial.deck;
    gameState.clearing = [];
    gameState.p1.hand = initial.p1Hand;
    gameState.p1.forest = [];
    gameState.p1.cave = 0;
    gameState.p2.hand = initial.p2Hand;
    gameState.p2.forest = [];
    gameState.p2.cave = 0;
    selectedHandIndex = null;
    saveState();
});

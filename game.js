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
const PROMO_FULL_CARDS = new Set([
    "p1.png",
    "p4.png",
    "p14.png",
    "p15.png",
    "p18.png",
    "p19.png",
    "p30.png"
]);

const PROMO_FLIP_TREES = new Set([
    "p1.png",
    "p4.png",
    "p14.png",
    "p15.png",
    "p18.png",
    "p19.png",
    "p30.png"
]);

function isSplitTreeCard(filename) {
    if (/^[ca]\d+\.png$/i.test(filename)) return true;

    const edgeMatch = filename.match(/^b(\d+)\.png$/i);
    if (edgeMatch && Number(edgeMatch[1]) >= 13) return true;

    if (/^p\d+\.png$/i.test(filename) && !PROMO_FULL_CARDS.has(filename.toLowerCase())) {
        return true;
    }

    return false;
}

function isEdgeTreeCard(filename) {
    const match = filename.toLowerCase().match(/^b(\d+)\.png$/);
    return !!match && Number(match[1]) >= 1 && Number(match[1]) <= 12;
}

function buildDeck(includeAlps, includeWoodlandEdge = false, includePromo = false) {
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

    // Rozšíření Pomezí / Woodland Edge (b1 až b36)
    if (includeWoodlandEdge) {
        for (let i = 1; i <= 36; i++) {
            cards.push(`b${i}.png`);
        }
    }

    // Promo karty (p1 až p30)
    if (includePromo) {
        for (let i = 1; i <= 30; i++) {
            cards.push(`p${i}.png`);
        }
    }

    // Zamíchání hlavního balíčku (Fisher-Yates)
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    // Rozdání 6 karet každému hráči
    const p1Hand = cards.splice(0, 6);
    const p2Hand = cards.splice(0, 6);

    // Pravidlo pro 2 hráče: odstranění karet před přimícháním Zimy
    // Základ: 30 | jen Alpy: 55 | jen Pomezí: 45 | Alpy + Pomezí: 80 (Promo počty nemění)
    let removeCount = 30;
    if (includeAlps && includeWoodlandEdge) {
        removeCount = 80;
    } else if (includeAlps) {
        removeCount = 55;
    } else if (includeWoodlandEdge) {
        removeCount = 45;
    }
    if (cards.length > removeCount) {
        cards.splice(0, removeCount);
    }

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
const closePreviewBtn = document.getElementById("closePreviewBtn");

const LONG_PRESS_MS = 450;
const MOVE_CANCEL_PX = 10;

let previewLockedByTouch = false;
let longPressTimer = null;
let longPressActive = false;
let suppressClickUntil = 0;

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

// ==========================================
// LUPA (MYŠ + DLOUHÉ PODRŽENÍ NA DOTYKU + FAILSAFE)
// ==========================================
function cancelLongPress() {
    if (longPressTimer) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
    }
}

function hidePreview() {
    cancelLongPress();
    previewLockedByTouch = false;
    longPressActive = false;
    previewEl.classList.add("hidden");
    previewEl.classList.remove("touch-preview");
    previewTreeContainer.classList.add("hidden");
    previewTreeContainer.innerHTML = "";
}

function showSingleCardPreview(filename, positionClass, isTouch) {
    previewEl.classList.remove("preview-top", "preview-bottom");
    previewEl.classList.add(positionClass);
    previewEl.classList.toggle("touch-preview", !!isTouch);
    previewTreeContainer.classList.add("hidden");
    previewTreeContainer.innerHTML = "";
    previewImg.src = `karty/${encodeURIComponent(filename)}`;
    previewImg.classList.remove("hidden");
    previewEl.classList.remove("hidden");
}

function showTreePreview(treeSlot, isMine, isTouch) {
    const topCount = (treeSlot.top || []).length;
    const bottomCount = (treeSlot.bottom || []).length;
    const leftCount = (treeSlot.left || []).length;
    const rightCount = (treeSlot.right || []).length;
    const totalAttached = topCount + bottomCount + leftCount + rightCount;

    // Můj les -> lupa nahoře (přes soupeře); soupeřův les -> lupa dole (přes mě)
    const positionClass = isMine ? "preview-top" : "preview-bottom";

    if (totalAttached === 0) {
        showSingleCardPreview(treeSlot.tree, positionClass, isTouch);
        return;
    }

    previewEl.classList.remove("preview-top", "preview-bottom");
    previewEl.classList.add(positionClass);
    previewEl.classList.toggle("touch-preview", !!isTouch);

    previewImg.classList.add("hidden");
    previewTreeContainer.innerHTML = "";
    previewTreeContainer.style.width = "";
    previewTreeContainer.style.height = "";

    const rawW = 68 + (leftCount + rightCount) * 34;
    const rawH = 98 + (topCount + bottomCount) * 48;

    // Max výška ekosystému = stejná výška jako jedna zvětšená karta (~410 px při šířce 276 px),
    // na menším okně se ještě zmenší, ať nepřeteče mimo obrazovku.
    const maxH = Math.min(410, Math.max(180, window.innerHeight - 140));
    const maxW = Math.max(200, window.innerWidth - 64);
    const scale = Math.min(4.06, maxH / rawH, maxW / rawW);

    // Nativní zvětšení rozměrů karet bez transform: scale(), aby text zůstal ostrý
    const clone = buildTreeSlotElement(treeSlot, false, false, scale);

    previewTreeContainer.appendChild(clone);
    previewTreeContainer.classList.remove("hidden");
    previewEl.classList.remove("hidden");
}

// Dlouhé podržení prstu pro otevření lupy (scroll prstem podržení zruší)
function bindLongPress(el, onOpen) {
    let startX = 0;
    let startY = 0;

    el.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse") return;
        if (e.target.closest(".attach-controls")) return;
        if (previewLockedByTouch) return;

        startX = e.clientX;
        startY = e.clientY;
        longPressActive = false;
        cancelLongPress();

        longPressTimer = setTimeout(() => {
            longPressTimer = null;
            longPressActive = true;
            previewLockedByTouch = true;
            onOpen();
            if (navigator.vibrate) navigator.vibrate(25);
        }, LONG_PRESS_MS);
    });

    el.addEventListener("pointermove", (e) => {
        if (!longPressTimer || e.pointerType === "mouse") return;
        if (Math.hypot(e.clientX - startX, e.clientY - startY) > MOVE_CANCEL_PX) {
            cancelLongPress();
        }
    });

    const endTouch = (e) => {
        if (e.pointerType === "mouse") return;
        cancelLongPress();
        if (longPressActive) {
            longPressActive = false;
            suppressClickUntil = Date.now() + 350;
        }
    };

    el.addEventListener("pointerup", endTouch);
    el.addEventListener("pointercancel", endTouch);
    el.addEventListener("contextmenu", (e) => e.preventDefault());
}

// Náhled jednotlivé karty (ruka / mýtina) -> zobrazí se nahoře, ať nepřekáží
function attachPreview(el, filename) {
    el.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "mouse" || previewLockedByTouch) return;
        showSingleCardPreview(filename, "preview-top", false);
    });
    el.addEventListener("pointerleave", (e) => {
        if (e.pointerType !== "mouse" || previewLockedByTouch) return;
        hidePreview();
    });

    bindLongPress(el, () => {
        showSingleCardPreview(filename, "preview-top", true);
    });
}

// Náhled celého ekosystému stromu na opačné straně obrazovky (ignoruje šipky pro zasunutí)
function attachTreeEcosystemPreview(slotEl, treeSlot, isMine) {
    slotEl.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse" || previewLockedByTouch) return;
        // Pokud je myš na žluté šipce pro zasunutí, lupu nespouštíme
        if (e.target.closest(".attach-controls")) {
            hidePreview();
            return;
        }
        showTreePreview(treeSlot, isMine, false);
    });

    slotEl.addEventListener("pointerleave", (e) => {
        if (e.pointerType !== "mouse" || previewLockedByTouch) return;
        hidePreview();
    });

    bindLongPress(slotEl, () => {
        showTreePreview(treeSlot, isMine, true);
    });
}

// Failsafe tlačítko "✕ Zavřít lupu" – zavře lupu v jakémkoliv stavu
if (closePreviewBtn) {
    const forceClose = (e) => {
        e.preventDefault();
        e.stopPropagation();
        hidePreview();
        suppressClickUntil = Date.now() + 350;
    };
    closePreviewBtn.addEventListener("pointerdown", forceClose);
    closePreviewBtn.addEventListener("click", forceClose);
}

// Klepnutí přímo na otevřenou dotykovou lupu ji zavře (bez prokliku pod ni)
previewEl.addEventListener("pointerdown", (e) => {
    if (!previewLockedByTouch) return;
    e.preventDefault();
    e.stopPropagation();
    hidePreview();
    suppressClickUntil = Date.now() + 350;
});

// Klepnutí kdekoliv mimo lupu ji zavře (a zablokuje nechtěný proklik)
document.addEventListener("pointerdown", (e) => {
    if (previewEl.classList.contains("hidden")) return;
    if (e.target.closest("#cardPreview")) return;

    if (previewLockedByTouch) {
        e.preventDefault();
        e.stopPropagation();
        hidePreview();
        suppressClickUntil = Date.now() + 350;
    } else if (e.pointerType !== "mouse") {
        hidePreview();
    }
}, true);

// Spolkne nechtěný klik hned po puštění dlouhého podržení nebo zavření lupy
document.addEventListener("click", (e) => {
    if (Date.now() < suppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
        suppressClickUntil = 0;
    }
}, true);

// Klávesnice: Escape zavře lupu, 1 (+) zasadí strom, 2 (ě) hodí na mýtinu, 3 (š) dá do jeskyně
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        hidePreview();
        return;
    }

    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;

    const target = e.target;
    const tag = target?.tagName?.toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) return;

    if (boardEl.classList.contains("hidden")) return;
    const scoreModal = document.getElementById("scoreModal");
    if (scoreModal && !scoreModal.classList.contains("hidden")) return;

    if (!gameState || selectedHandIndex === null) return;

    const key = e.key ? e.key.toLowerCase() : "";
    let btnId = null;

    if (e.code === "Digit1" || e.code === "Numpad1" || key === "1" || key === "+") {
        btnId = "playTreeBtn";
    } else if (e.code === "Digit2" || e.code === "Numpad2" || key === "2" || key === "ě") {
        btnId = "discardToClearingBtn";
    } else if (e.code === "Digit3" || e.code === "Numpad3" || key === "3" || key === "š") {
        btnId = "addToCaveBtn";
    }

    if (!btnId) return;
    const btn = document.getElementById(btnId);
    if (btn && !btn.disabled) {
        e.preventDefault();
        btn.click();
    }
});

// Založit novou hru (hráč 1)
document.getElementById("createBtn").addEventListener("click", () => {
    const name = document.getElementById("playerName").value.trim() || "Hráč 1";
    roomCode = document.getElementById("roomCode").value.trim().toLowerCase();
    if (!roomCode) return alert("Zadej kód místnosti!");

    myRole = "p1";
    undoHistory = [];
    updateUndoButton();
    const includeAlps = document.getElementById("includeAlps").checked;
    const includeWoodlandEdge = document.getElementById("includeWoodlandEdge")?.checked || false;
    const includePromo = document.getElementById("includePromo")?.checked || false;
    const initial = buildDeck(includeAlps, includeWoodlandEdge, includePromo);

    const newState = {
        includeAlps: includeAlps,
        includeWoodlandEdge: includeWoodlandEdge,
        includePromo: includePromo,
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
            includeWoodlandEdge: data.includeWoodlandEdge || false,
            includePromo: data.includePromo || false,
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
// 4. VYKRESLENÍ STOLU A EKOSYSTÉMŮ STROMŮ
// ==========================================
function renderGame() {
    if (!gameState) return;
    if (!previewLockedByTouch) hidePreview();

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

    // Jména hráčů a počítadla karet v ruce / jeskyni
    document.getElementById("myNameDisplay").textContent = `Tvůj les (${me.name})`;
    document.getElementById("opponentName").textContent = opp.name;
    document.getElementById("opponentHandCount").textContent = opp.hand.length;
    const oppCaveEl = document.getElementById("opponentCaveCount");
    if (oppCaveEl) oppCaveEl.textContent = opp.cave || 0;

    // Dobírací balíček
    document.getElementById("deckCount").textContent = gameState.deck.length;

    // Mýtina
    const clearingEl = document.getElementById("clearingCards");
    clearingEl.innerHTML = "";
    const clearingLen = gameState.clearing.length;
    document.getElementById("clearingCount").textContent = clearingLen;
    const clearingHeaderEl = document.getElementById("clearingHeader");
    const clearingFullNoteEl = document.getElementById("clearingFullNote");
    const isClearingFull = clearingLen >= 10;
    if (clearingHeaderEl) clearingHeaderEl.classList.toggle("clearing-full", isClearingFull);
    if (clearingFullNoteEl) clearingFullNoteEl.classList.toggle("hidden", !isClearingFull);

    gameState.clearing.forEach((cardFile, idx) => {
        const img = document.createElement("img");
        img.src = `karty/${encodeURIComponent(cardFile)}`;
        img.className = "card-img";
        img.title = "Klikni pro dobrání z mýtiny do ruky";
        attachPreview(img, cardFile);
        img.addEventListener("click", () => {
            if (me.hand.length >= 10) return alert("Máš plnou ruku (max 10 karet)!");
            pushUndoState();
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

    // Tlačítka pro vybranou kartu a moje jeskyně
    const hasSel = selectedHandIndex !== null && me.hand[selectedHandIndex] !== undefined;
    document.getElementById("playTreeBtn").disabled = !hasSel;
    document.getElementById("discardToClearingBtn").disabled = !hasSel;
    document.getElementById("addToCaveBtn").disabled = !hasSel;
    const myCaveEl = document.getElementById("myCaveCount");
    if (myCaveEl) myCaveEl.textContent = me.cave || 0;

    // Vykreslení obou lesů
    renderForest(document.getElementById("myForest"), me.forest, true);
    renderForest(document.getElementById("opponentForest"), opp.forest, false);
}

// Sestavení jednoho ekosystému stromu s přesným zarovnáním vůči středovému stromu (polovina karty viditelná)
function buildTreeSlotElement(treeSlot, isMine, withHoverPreview, unitScale = 1) {
    const slotEl = document.createElement("div");
    slotEl.className = "tree-slot";

    const topCards = treeSlot.top || [];
    const bottomCards = treeSlot.bottom || [];
    const leftCards = treeSlot.left || [];
    const rightCards = treeSlot.right || [];

    const isScaled = unitScale !== 1;
    // Každá přiložená karta vyčuhuje přesně o polovinu své šířky (34px) / výšky (48px) – při unitScale > 1 nativně zvětšené
    const baseW = Math.round(68 * unitScale);
    const baseH = Math.round(98 * unitScale);
    const stripX = Math.round(34 * unitScale);
    const stripY = Math.round(48 * unitScale);
    const overlapX = baseW - stripX;
    const overlapY = baseH - stripY;
    const scaledRadius = Math.min(8, Math.max(5, Math.round(2 * unitScale)));

    const applyCardStyle = (imgEl) => {
        if (!isScaled) return;
        imgEl.style.width = `${baseW}px`;
        imgEl.style.height = `${baseH}px`;
        imgEl.style.borderRadius = `${scaledRadius}px`;
    };

    const padLeft = leftCards.length * stripX;
    const padRight = rightCards.length * stripX;
    const padTop = topCards.length * stripY;
    const padBottom = bottomCards.length * stripY;

    slotEl.style.width = `${baseW + padLeft + padRight}px`;
    slotEl.style.height = `${baseH + padTop + padBottom}px`;

    // 4 strany kolem stromu napozicované přesně ke hranám středového stromu
    const sides = [
        { key: "top", list: topCards },
        { key: "bottom", list: bottomCards },
        { key: "left", list: leftCards },
        { key: "right", list: rightCards }
    ];

    sides.forEach(({ key, list }) => {
        if (list.length === 0) return;
        const sideDiv = document.createElement("div");
        sideDiv.className = `side-${key}`;

        if (key === "top") {
            sideDiv.style.left = `${padLeft}px`;
            sideDiv.style.top = "0px";
        } else if (key === "bottom") {
            sideDiv.style.left = `${padLeft}px`;
            sideDiv.style.bottom = "0px";
        } else if (key === "left") {
            sideDiv.style.left = "0px";
            sideDiv.style.top = `${padTop}px`;
        } else if (key === "right") {
            sideDiv.style.right = "0px";
            sideDiv.style.top = `${padTop}px`;
        }

        list.forEach((cFile, i) => {
            const cImg = document.createElement("img");
            cImg.src = `karty/${encodeURIComponent(cFile)}`;
            cImg.className = "card-img";
            cImg.style.zIndex = String(25 - i);
            applyCardStyle(cImg);
            if (isScaled && i > 0) {
                if (key === "top") cImg.style.marginBottom = `-${overlapY}px`;
                else if (key === "bottom") cImg.style.marginTop = `-${overlapY}px`;
                else if (key === "left") cImg.style.marginRight = `-${overlapX}px`;
                else if (key === "right") cImg.style.marginLeft = `-${overlapX}px`;
            }
            sideDiv.appendChild(cImg);
        });
        slotEl.appendChild(sideDiv);
    });

    // Středový strom na přesných souřadnicích [padLeft, padTop]
    const treeImg = document.createElement("img");
    treeImg.src = `karty/${encodeURIComponent(treeSlot.tree)}`;
    treeImg.className = "card-img tree-center";
    treeImg.style.left = `${padLeft}px`;
    treeImg.style.top = `${padTop}px`;
    applyCardStyle(treeImg);

    // Pokud je to můj les a mám vybranou kartu v ruce, zobrazím tlačítka pro zasunutí přímo na stromě
    if (isMine && selectedHandIndex !== null) {
        const controls = document.createElement("div");
        controls.className = "attach-controls";
        controls.style.left = `${padLeft}px`;
        controls.style.top = `${padTop}px`;
        controls.innerHTML = `
            <button class="btn-top" data-side="top">▲</button>
            <button class="btn-left" data-side="left">◀</button>
            <button class="btn-right" data-side="right">▶</button>
            <button class="btn-bottom" data-side="bottom">▼</button>
        `;
        controls.querySelectorAll("button").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                pushUndoState();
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

    if (withHoverPreview) {
        attachTreeEcosystemPreview(slotEl, treeSlot, isMine);
    }

    return slotEl;
}

function renderForest(container, forestArray, isMine) {
    container.innerHTML = "";
    forestArray.forEach((treeSlot) => {
        const slotEl = buildTreeSlotElement(treeSlot, isMine, true);
        container.appendChild(slotEl);
    });
}

// ==========================================
// 5. AKČNÍ TLAČÍTKA
// ==========================================

// Tlačítko Zpět (vrátí až 3 poslední kroky)
document.getElementById("undoBtn").addEventListener("click", () => {
    if (undoHistory.length === 0) return;
    gameState = undoHistory.pop();
    selectedHandIndex = null;
    updateUndoButton();
    saveState();
});

// Dobrat z balíčku (včetně automatického vyhodnocení karet Zima)
document.getElementById("drawDeck").addEventListener("click", () => {
    if (!gameState || gameState.deck.length === 0) return alert("Balíček je prázdný!");
    if (gameState.winterCount >= 3) return alert("Už přišla třetí Zima, hra skončila!");
    const me = gameState[myRole];
    if (me.hand.length >= 10) return alert("Máš plnou ruku (max 10 karet)!");

    pushUndoState();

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

// Zasadit vybranou kartu jako nový strom (nebo sazenici otočenou rubem nahoru)
document.getElementById("playTreeBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    pushUndoState();
    const me = gameState[myRole];
    const card = me.hand.splice(selectedHandIndex, 1)[0];
    // Dělené karty (c*, a*, b13–b36, p* kromě celých) jsou při zasazení jako sazenice otočené rubem nahoru
    const isSplitCard = isSplitTreeCard(card);
    const treeFile = isSplitCard ? "back.png" : card;
    me.forest.push({ tree: treeFile, top: [], bottom: [], left: [], right: [] });

    // Za zahrání skutečného stromu (kromě b1–b12 z Pomezí) otočíme vrchní kartu z balíčku na mýtinu
    const lowerCard = card.toLowerCase();
    const shouldFlipToClearing = !isSplitCard && (PROMO_FLIP_TREES.has(lowerCard) || !isEdgeTreeCard(lowerCard));

    if (shouldFlipToClearing && gameState.winterCount < 3) {
        while (gameState.deck.length > 0) {
            const flipped = gameState.deck.pop();
            if (flipped === "zima x3.png") {
                gameState.winterCount += 1;
                if (gameState.winterCount >= 3) {
                    selectedHandIndex = null;
                    saveState();
                    alert("❄️ Při otáčení karty na mýtinu vyšla 3. karta ZIMA! Hra okamžitě končí, spočítejte body!");
                    return;
                } else {
                    alert(`❄️ Při otáčení karty na mýtinu vyšla karta ZIMA (${gameState.winterCount}/3)! Otáčí se další karta.`);
                }
            } else {
                gameState.clearing.push(flipped);
                break;
            }
        }
    }

    selectedHandIndex = null;
    saveState();
});

// Odložit kartu na mýtinu
document.getElementById("discardToClearingBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    pushUndoState();
    const me = gameState[myRole];
    const card = me.hand.splice(selectedHandIndex, 1)[0];
    gameState.clearing.push(card);
    selectedHandIndex = null;
    saveState();
});

// Dát kartu do jeskyně
document.getElementById("addToCaveBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    pushUndoState();
    const me = gameState[myRole];
    me.hand.splice(selectedHandIndex, 1);
    me.cave = (me.cave || 0) + 1;
    selectedHandIndex = null;
    saveState();
});

// Vymazat mýtinu (při 10+ kartách)
document.getElementById("clearClearingBtn").addEventListener("click", () => {
    if (!gameState) return;
    pushUndoState();
    gameState.clearing = [];
    saveState();
});

// Nové rozdání
document.getElementById("newGameBtn").addEventListener("click", () => {
    if (!gameState) return;
    if (!confirm("Opravdu zamíchat všechny karty a rozdat znovu?")) return;
    undoHistory = [];
    updateUndoButton();
    const initial = buildDeck(
        gameState.includeAlps,
        gameState.includeWoodlandEdge,
        gameState.includePromo
    );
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
});

// ==========================================
// 6. VÝPOČET A ZOBRAZENÍ BODŮ
// ==========================================
function renderScoreModal() {
    if (!gameState || typeof calculateScore !== "function") {
        alert("Soubor scoring.js se ještě nenačetl!");
        return;
    }

    const p1Score = calculateScore(gameState.p1.forest, gameState.p1.cave, gameState.p2.forest);
    const p2Score = calculateScore(gameState.p2.forest, gameState.p2.cave, gameState.p1.forest);

    let winnerText = "🤝 Je to remíza!";
    if (p1Score.total > p2Score.total) {
        winnerText = `🏆 Vítěz: ${gameState.p1.name} (${p1Score.total} vs ${p2Score.total})`;
    } else if (p2Score.total > p1Score.total) {
        winnerText = `🏆 Vítěz: ${gameState.p2.name} (${p2Score.total} vs ${p1Score.total})`;
    }

    const buildCardHtml = (name, score) => {
        const detailsHtml = score.details.length > 0
            ? score.details.map(d => `<li>${d.label}: <strong>+${d.points}</strong></li>`).join("")
            : "<li>Žádné bodované karty.</li>";

        return `
            <div class="score-card">
                <h3>
                    <span>${name}</span>
                    <span class="score-total">${score.total} b</span>
                </h3>
                <div class="score-summary-row"><span>🌳 Stromy</span><strong>${score.trees}</strong></div>
                <div class="score-summary-row"><span>🦋 Horní karty</span><strong>${score.top}</strong></div>
                <div class="score-summary-row"><span>🍄 Spodní karty</span><strong>${score.bottom}</strong></div>
                <div class="score-summary-row"><span>🦊 Zvířata (vlevo/vpravo)</span><strong>${score.leftRight}</strong></div>
                <div class="score-summary-row"><span>🕳️ Jeskyně</span><strong>${score.cave}</strong></div>
                <ul class="score-details-list">${detailsHtml}</ul>
            </div>
        `;
    };

    const bodyEl = document.getElementById("scoreResultsBody");
    bodyEl.innerHTML = `
        <div class="score-winner">${winnerText}</div>
        <div class="score-grid">
            ${buildCardHtml(gameState.p1.name, p1Score)}
            ${buildCardHtml(gameState.p2.name, p2Score)}
        </div>
    `;

    document.getElementById("scoreModal").classList.remove("hidden");
}

document.getElementById("scoreBtn").addEventListener("click", renderScoreModal);

document.getElementById("closeScoreModalBtn").addEventListener("click", () => {
    document.getElementById("scoreModal").classList.add("hidden");
});

// Zavření okna kliknutím mimo něj
document.getElementById("scoreModal").addEventListener("click", (e) => {
    if (e.target.id === "scoreModal") {
        e.currentTarget.classList.add("hidden");
    }
});

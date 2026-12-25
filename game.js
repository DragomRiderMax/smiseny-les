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

const CUSTOM_SPLIT_CARDS = new Set([
    "v1.png"
]);

function isSplitTreeCard(filename) {
    if (!filename) return false;
    const lower = filename.toLowerCase();
    if (CUSTOM_SPLIT_CARDS.has(lower)) return true;
    if (/^[cak]\d+\.png$/i.test(filename)) return true;

    const edgeMatch = filename.match(/^b(\d+)\.png$/i);
    if (edgeMatch && Number(edgeMatch[1]) >= 13) return true;

    if (/^p\d+\.png$/i.test(filename) && !PROMO_FULL_CARDS.has(lower)) {
        return true;
    }

    return false;
}

function isEdgeTreeCard(filename) {
    const match = filename.toLowerCase().match(/^b(\d+)\.png$/);
    return !!match && Number(match[1]) >= 1 && Number(match[1]) <= 12;
}

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function formatCardLabel(filename, side = null) {
    if (!filename) return "karta";
    if (filename === "back.png") return "sazenice";
    if (typeof CARD_DB !== "undefined" && CARD_DB[filename]) {
        const info = CARD_DB[filename];
        if (side && info[side]?.name) return info[side].name;
        if (info.name) return info.name;
        if (info.top?.name && info.bottom?.name) return `${info.top.name}/${info.bottom.name}`;
        if (info.left?.name && info.right?.name) return `${info.left.name}/${info.right.name}`;
    }
    return filename.replace(/\.png$/i, "");
}

const TREE_LOG_FORMS = {
    "buk": { to: "k Buku", isShrub: false },
    "bříza": { to: "k Bříze", isShrub: false },
    "dub": { to: "k Dubu", isShrub: false },
    "borovice": { to: "k Borovici", isShrub: false },
    "javor": { to: "k Javoru", isShrub: false },
    "kaštan": { to: "ke Kaštanu", isShrub: false },
    "lípa": { to: "k Lípě", isShrub: false },
    "jedle": { to: "k jedli", isShrub: false },
    "modřín": { to: "k modřínu", isShrub: false },
    "borovice limba": { to: "k Borovici limbě", isShrub: false },
    "bříza pýřitá": { to: "k Bříze pýřité", isShrub: false },
    "palma": { to: "k Palmě", isShrub: false },
    "dub cer": { to: "k Dubu ceru", isShrub: false },
    "oh tannenbaum": { to: "k Oh Tannenbaum", isShrub: false },
    "památná lípa": { to: "k Památné lípě", isShrub: false },
    "kanadský javor": { to: "ke Kanadskému javoru", isShrub: false },
    "sekvoj": { to: "k Sekvoji", isShrub: false },
    "zerav obrovský": { to: "k Zeravu obrovskému", isShrub: false },
    "lookout": { to: "ke kartě Lookout", isShrub: false },
    "bez": { to: "k Bezu", isShrub: true },
    "líska": { to: "k Lísce", isShrub: true },
    "trnka": { to: "k Trnce", isShrub: true },
    "sazenice": { to: "k Sazenici", isShrub: false }
};

function getTreeLogMeta(filename) {
    if (!filename || filename === "back.png") {
        return { name: "Sazenice", to: "k Sazenici", isShrub: false };
    }
    const rawName = (typeof CARD_DB !== "undefined" && CARD_DB[filename]?.name)
        ? CARD_DB[filename].name
        : filename.replace(/\.png$/i, "");

    const entry = TREE_LOG_FORMS[rawName.toLowerCase()];
    if (entry) {
        return { name: rawName, to: entry.to, isShrub: entry.isShrub };
    }
    return { name: rawName, to: `k ${rawName}`, isShrub: false };
}

function makeLogEntry(text, struck = false) {
    return {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        text,
        struck: !!struck
    };
}

function normalizeLogList(rawLog, fallbackText = "") {
    const list = Array.isArray(rawLog)
        ? rawLog
        : (fallbackText ? [fallbackText] : []);
    return list.map(item =>
        typeof item === "string"
            ? makeLogEntry(item, false)
            : {
                id: item?.id || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                text: item?.text || "",
                struck: !!item?.struck
            }
    );
}

function appendLogToState(state, text) {
    if (!state || !text) return;
    const normalized = normalizeLogList(state.actionLog, state.lastAction);
    normalized.unshift(makeLogEntry(text, false));
    state.actionLog = normalized.slice(0, 12);
    state.lastAction = text;
}

function pushActionLog(text) {
    if (!gameState || !text) return;
    appendLogToState(gameState, text);
}

function buildDeck(includeAlps, includeWoodlandEdge = false, includePromo = false, includeCustom = false, includeCascadia = false) {
    let cards = [];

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

    for (let i = 70; i <= 161; i++) {
        cards.push(`c${i}.png`);
    }

    if (includeAlps) {
        for (let i = 0; i < 7; i++) cards.push("modrin x7.png");
        for (let i = 0; i < 7; i++) cards.push("borovice L x7.png");
        for (let i = 15; i <= 36; i++) cards.push(`a${i}.png`);
    }

    if (includeWoodlandEdge) {
        for (let i = 1; i <= 36; i++) {
            cards.push(`b${i}.png`);
        }
    }

    if (includePromo) {
        for (let i = 1; i <= 30; i++) {
            cards.push(`p${i}.png`);
        }
    }

    if (includeCustom) {
        cards.push("v1.png");
    }

    if (includeCascadia) {
        for (let i = 0; i < 7; i++) cards.push("sekvoj x7.png");
        for (let i = 0; i < 7; i++) cards.push("zerav obrovský x7.png");
        for (let i = 15; i <= 36; i++) cards.push(`k${i}.png`);
        if (Array.isArray(window.CASCADIA_DECK_CARDS)) {
            cards.push(...window.CASCADIA_DECK_CARDS);
        }
    }

    shuffleArray(cards);

    const p1Hand = cards.splice(0, 6);
    const p2Hand = cards.splice(0, 6);

    let removeCount = 30;
    if (includeAlps && includeWoodlandEdge) {
        removeCount = 80;
    } else if (includeAlps) {
        removeCount = 55;
    } else if (includeWoodlandEdge) {
        removeCount = 45;
    }
    if (includeCascadia) {
        removeCount += 15;
    }
    let removedCards = [];
    if (cards.length > removeCount) {
        removedCards = cards.splice(0, removeCount);
    }

    const thirdSize = Math.floor(cards.length / 3);
    const bottomThird = cards.splice(0, thirdSize);
    bottomThird.push("zima x3.png", "zima x3.png");
    shuffleArray(bottomThird);

    cards = [...bottomThird, "zima x3.png", ...cards];

    return { deck: cards, p1Hand, p2Hand, removedCards };
}

// ==========================================
// 2B. SPECIÁLNÍ EFEKTY (OH TANNENBAUM, PANDA, LOOKOUT)
// ==========================================
function slotHasMistletoe(treeSlot) {
    return (treeSlot?.top || []).some(f => f.toLowerCase() === "p12.png");
}

function stateHasTree(state, file) {
    if (!state) return false;
    const lower = file.toLowerCase();
    const inP1 = (state.p1?.forest || []).some(s => (s.tree || "").toLowerCase() === lower && !slotHasMistletoe(s));
    const inP2 = (state.p2?.forest || []).some(s => (s.tree || "").toLowerCase() === lower && !slotHasMistletoe(s));
    return inP1 || inP2;
}

function anyPlayerHasTree(file) {
    return stateHasTree(gameState, file);
}

function drawNonWinterFromState(state, contextLabel = "Dobírání", alerts = []) {
    state.deck = Array.isArray(state.deck) ? state.deck : [];
    state.winterCount = state.winterCount || 0;

    while (state.deck.length > 0) {
        const card = state.deck.pop();
        if (card === "zima x3.png") {
            state.winterCount += 1;
            if (state.winterCount >= 3) {
                if (stateHasTree(state, "p15.png") && !state.tannenbaumReshuffled) {
                    state.tannenbaumReshuffled = true;
                    state.winterCount = 2;
                    state.deck.push("zima x3.png");
                    shuffleArray(state.deck);
                    appendLogToState(state, "🎄 Oh Tannenbaum! 3. Zima se zamíchala zpět do balíčku.");
                    alerts.push("🎄 Oh Tannenbaum! 3. karta ZIMA se poprvé zamíchala zpět do balíčku. Hra pokračuje!");
                    continue;
                }
                appendLogToState(state, "❄️ Vyšla 3. karta ZIMA – konec hry!");
                return { card: null, gameOver: true };
            }
            alerts.push(`❄️ ${contextLabel}: vyšla karta ZIMA (${state.winterCount}/3)!`);
        } else {
            return { card, gameOver: false };
        }
    }
    return { card: null, gameOver: false };
}

function drawNonWinterCard(contextLabel = "Dobírání") {
    const alerts = [];
    const res = drawNonWinterFromState(gameState, contextLabel, alerts);
    alerts.forEach(msg => alert(msg));
    return res;
}

function cardHasHoofed(file) {
    if (typeof CARD_DB === "undefined" || typeof HOOFED_NAMES === "undefined") return false;
    const info = CARD_DB[file];
    if (!info) return false;
    const names = [];
    if (info.split === "full" && info.name) names.push(info.name);
    if (info.top?.name) names.push(info.top.name);
    if (info.bottom?.name) names.push(info.bottom.name);
    if (info.left?.name) names.push(info.left.name);
    if (info.right?.name) names.push(info.right.name);
    return names.some(n => HOOFED_NAMES.includes(n));
}

function showLookoutModal(peeked, eligible, onFinish) {
    const existing = document.getElementById("lookoutModal");
    if (existing) existing.remove();

    const modal = document.createElement("div");
    modal.id = "lookoutModal";
    modal.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.75);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px;";

    const box = document.createElement("div");
    box.style.cssText = "background:#1e2920;color:#fff;border:2px solid #7fa36e;border-radius:12px;padding:20px;max-width:680px;width:100%;text-align:center;";

    const title = document.createElement("h3");
    title.textContent = "🗼 Lookout – vyber 1 kopytníka do ruky (zbytek jde na mýtinu)";
    title.style.marginTop = "0";
    box.appendChild(title);

    const row = document.createElement("div");
    row.style.cssText = "display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:16px 0;";

    peeked.forEach(file => {
        const isEligible = eligible.includes(file);
        const wrap = document.createElement("div");
        wrap.style.cssText = `display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px;border-radius:8px;border:2px solid ${isEligible ? "#facc15" : "transparent"};opacity:${isEligible ? "1" : "0.45"};`;

        const img = document.createElement("img");
        img.src = `karty/${encodeURIComponent(file)}`;
        img.style.cssText = "width:96px;height:140px;object-fit:cover;border-radius:6px;cursor:" + (isEligible ? "pointer" : "default") + ";";
        wrap.appendChild(img);

        if (isEligible) {
            const btn = document.createElement("button");
            btn.textContent = "Vzít do ruky";
            btn.style.cssText = "padding:4px 10px;border:none;border-radius:6px;background:#facc15;color:#111;font-weight:bold;cursor:pointer;";
            const pick = () => {
                modal.remove();
                onFinish(file);
            };
            btn.addEventListener("click", pick);
            img.addEventListener("click", pick);
            wrap.appendChild(btn);
        } else {
            const lbl = document.createElement("span");
            lbl.textContent = "Není kopytník";
            lbl.style.fontSize = "12px";
            wrap.appendChild(lbl);
        }

        row.appendChild(wrap);
    });

    box.appendChild(row);

    const skipBtn = document.createElement("button");
    skipBtn.textContent = "Nevybrat nic (vše na mýtinu)";
    skipBtn.style.cssText = "padding:8px 16px;border:1px solid #aaa;border-radius:6px;background:transparent;color:#fff;cursor:pointer;";
    skipBtn.addEventListener("click", () => {
        modal.remove();
        onFinish(null);
    });
    box.appendChild(skipBtn);

    modal.appendChild(box);
    document.body.appendChild(modal);
}

async function runLookoutResolution(chosen) {
    if (!roomCode) return;
    const role = myRole;
    const alerts = [];
    let errorMsg = null;

    const result = await db.ref("rooms/" + roomCode).transaction((curr) => {
        if (!curr) return curr;
        const pending = Array.isArray(curr.pendingLookout) ? curr.pendingLookout : [];
        if (pending.length === 0) return curr;

        const player = curr[role];
        if (!player) return curr;
        player.hand = Array.isArray(player.hand) ? player.hand : [];
        curr.clearing = Array.isArray(curr.clearing) ? curr.clearing : [];

        if (chosen && player.hand.length < 10) {
            player.hand.push(chosen);
            const idx = pending.indexOf(chosen);
            const rest = pending.filter((_, i) => i !== idx);
            curr.clearing.push(...rest);
            appendLogToState(curr, `${player.name || role}: Lookout vzal ${formatCardLabel(chosen)}`);
        } else {
            if (chosen && player.hand.length >= 10) {
                alerts.push("Máš plnou ruku (max 10 karet) – všechny karty jdou na mýtinu.");
            }
            curr.clearing.push(...pending);
            appendLogToState(curr, `${player.name || role}: Lookout poslal ${pending.length} karet na mýtinu`);
        }

        delete curr.pendingLookout;
        return curr;
    });

    alerts.forEach(msg => alert(msg));
    if (errorMsg) alert(errorMsg);
    if (result.committed) {
        selectedHandIndex = null;
        localHandOrder = null;
        clearPendingHandSync();
        renderGame();
    }
}

// ==========================================
// 3. STAV HRY, HISTORIE (ZPĚT), BOT A SYNCHRONIZACE
// ==========================================
let roomCode = "";
let myRole = "p1";
let gameState = null;
let selectedHandIndex = null;
let localHandOrder = null;
let handSyncTimer = null;
let pendingHandOrderToSync = null;
let undoHistory = [];
let isMutatingRoom = false;

let botEnabled = false;
let isBotThinking = false;
let autoBotTimer = null;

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

function syncBotUi() {
    const hideBotControls = !!gameState?.humanJoined;
    const toggleBtn = document.getElementById("botToggleBtn");
    if (toggleBtn) {
        toggleBtn.classList.toggle("hidden", hideBotControls);
        toggleBtn.textContent = botEnabled ? "🤖 Auto AI: ZAP" : "🤖 Auto AI: VYP";
        toggleBtn.classList.toggle("active", botEnabled);
    }
    const turnBtn = document.getElementById("botTurnBtn");
    if (turnBtn) {
        turnBtn.classList.toggle("hidden", hideBotControls);
        turnBtn.disabled = isBotThinking || isMutatingRoom || (gameState?.winterCount || 0) >= 3;
    }
}

async function runBotTurnNow(options = {}) {
    if (!window.MixedForestBot || !gameState || gameState.humanJoined || isBotThinking || isMutatingRoom) return;
    if ((gameState.winterCount || 0) >= 3) return;

    const botRole = myRole === "p1" ? "p2" : "p1";
    const turnBtn = document.getElementById("botTurnBtn");
    const oldText = turnBtn ? turnBtn.textContent : "";

    isBotThinking = true;
    if (turnBtn) turnBtn.textContent = "🤖 Počítám 15 kol...";
    syncBotUi();

    try {
        await window.MixedForestBot.executeBotTurn(botRole, {
            roundsHorizon: 15,
            rolloutsPerAction: 24,
            ...options
        });
    } finally {
        isBotThinking = false;
        if (turnBtn && oldText) turnBtn.textContent = oldText;
        syncBotUi();
    }
}

function maybeScheduleBotTurn() {
    if (!botEnabled || !gameState || gameState.humanJoined || isBotThinking) return;
    if ((gameState.winterCount || 0) >= 3) return;
    if (autoBotTimer) clearTimeout(autoBotTimer);
    autoBotTimer = setTimeout(() => {
        runBotTurnNow({ rolloutsPerAction: 16 });
    }, 350);
}

function clearHandSyncTimer() {
    if (handSyncTimer) {
        clearTimeout(handSyncTimer);
        handSyncTimer = null;
    }
}

function clearPendingHandSync() {
    clearHandSyncTimer();
    pendingHandOrderToSync = null;
}

function flushHandOrderToFirebase(orderOverride = null) {
    clearHandSyncTimer();
    const targetOrder = Array.isArray(orderOverride) ? [...orderOverride] : pendingHandOrderToSync;
    pendingHandOrderToSync = null;
    if (!roomCode || !Array.isArray(targetOrder) || targetOrder.length === 0) return;

    const role = myRole;
    db.ref(`rooms/${roomCode}/${role}/hand`).transaction((currHand) => {
        if (!hasSameCardSet(currHand, targetOrder)) return currHand;
        return targetOrder;
    });
}

function scheduleHandOrderSync(nextOrder, delayMs = 5000) {
    pendingHandOrderToSync = [...nextOrder];
    clearHandSyncTimer();
    handSyncTimer = setTimeout(() => {
        flushHandOrderToFirebase();
    }, delayMs);
}

function clearHandSelection({ flushOrder = false } = {}) {
    const orderToFlush = flushOrder ? (pendingHandOrderToSync || localHandOrder) : null;
    clearPendingHandSync();
    selectedHandIndex = null;
    localHandOrder = null;
    renderGame();
    if (orderToFlush) {
        flushHandOrderToFirebase(orderToFlush);
    }
}

function hasSameCardSet(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    const sortedA = [...a].sort();
    const sortedB = [...b].sort();
    return sortedA.every((val, i) => val === sortedB[i]);
}

function getMyHandView(player) {
    const serverHand = Array.isArray(player?.hand) ? player.hand : [];
    if (!Array.isArray(localHandOrder)) return serverHand;
    if (!hasSameCardSet(localHandOrder, serverHand)) {
        localHandOrder = null;
        return serverHand;
    }
    return localHandOrder;
}

function applyLocalHandOrderToNext(next, role) {
    const player = next?.[role];
    if (!player || !Array.isArray(player.hand) || !Array.isArray(localHandOrder)) return;
    if (hasSameCardSet(localHandOrder, player.hand)) {
        player.hand = [...localHandOrder];
    }
}

function applySavedHandOrder(player, savedOrder) {
    if (!player || !Array.isArray(player.hand) || !Array.isArray(savedOrder)) return;
    if (hasSameCardSet(savedOrder, player.hand)) {
        player.hand = [...savedOrder];
    }
}

function normalizeRoomState(data) {
    const parsedLog = normalizeLogList(data.actionLog, data.lastAction);
    const humanJoined = !!data.humanJoined;
    return {
        includeAlps: data.includeAlps || false,
        includeWoodlandEdge: data.includeWoodlandEdge || false,
        includeCascadia: data.includeCascadia || false,
        includePromo: data.includePromo || false,
        includeCustom: data.includeCustom || false,
        humanJoined,
        botEnabled: data.botEnabled !== undefined ? !!data.botEnabled : !humanJoined,
        winterCount: data.winterCount || 0,
        tannenbaumReshuffled: data.tannenbaumReshuffled || false,
        lastAction: parsedLog[0]?.text || "Zatím žádný tah.",
        actionLog: parsedLog,
        deck: data.deck || [],
        removedCards: data.removedCards || [],
        clearing: data.clearing || [],
        pendingLookout: Array.isArray(data.pendingLookout) ? data.pendingLookout : null,
        persistent: data.persistent || null,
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
}

function pushUndoState(snapshotState = gameState) {
    if (!snapshotState) return;
    undoHistory.push(JSON.parse(JSON.stringify(snapshotState)));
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

async function runRoomTransaction(mutator, { recordUndo = false, keepSelection = false, triggerBot = false } = {}) {
    if (!roomCode || isMutatingRoom) return { committed: false };
    isMutatingRoom = true;
    syncBotUi();
    const role = myRole;
    const alerts = [];
    let abortReason = null;
    let beforeSnapshot = null;
    let lookoutPeeked = null;

    try {
        const result = await db.ref("rooms/" + roomCode).transaction((curr) => {
            if (!curr) return curr;
            const next = JSON.parse(JSON.stringify(curr));
            if (recordUndo && !beforeSnapshot) {
                beforeSnapshot = JSON.parse(JSON.stringify(curr));
            }
            applyLocalHandOrderToNext(next, role);
            const ctx = {
                role,
                alerts,
                abort: (msg) => {
                    abortReason = msg || "Akci nelze provést.";
                },
                setLookoutPeeked: (cards) => {
                    lookoutPeeked = cards;
                }
            };
            const updated = mutator(next, ctx);
            if (abortReason) return;
            return updated || next;
        });

        alerts.forEach(msg => alert(msg));

        if (abortReason) {
            alert(abortReason);
            return { committed: false, aborted: true };
        }

        if (result.committed) {
            if (recordUndo && beforeSnapshot) {
                pushUndoState(beforeSnapshot);
            }
            localHandOrder = null;
            clearPendingHandSync();
            if (!keepSelection) {
                selectedHandIndex = null;
            }
            renderGame();
            if (lookoutPeeked && lookoutPeeked.length > 0) {
                const eligible = lookoutPeeked.filter(cardHasHoofed);
                if (eligible.length === 0) {
                    await runLookoutResolution(null);
                } else {
                    showLookoutModal(lookoutPeeked, eligible, (chosen) => {
                        runLookoutResolution(chosen);
                    });
                }
            } else if (triggerBot) {
                maybeScheduleBotTurn();
            }
        }
        return result;
    } finally {
        isMutatingRoom = false;
        syncBotUi();
    }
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

    const positionClass = isMine ? "preview-top" : "preview-bottom";

    if (totalAttached === 0) {
        const displayTree = slotHasMistletoe(treeSlot) ? "back.png" : treeSlot.tree;
        showSingleCardPreview(displayTree, positionClass, isTouch);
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

    const maxH = Math.min(410, Math.max(180, window.innerHeight - 140));
    const maxW = Math.max(200, window.innerWidth - 64);
    const scale = Math.min(4.06, maxH / rawH, maxW / rawW);

    const clone = buildTreeSlotElement(treeSlot, false, false, scale);

    previewTreeContainer.appendChild(clone);
    previewTreeContainer.classList.remove("hidden");
    previewEl.classList.remove("hidden");
}

function bindLongPress(el, onOpen) {
    let startX = 0;
    let startY = 0;

    el.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse") return;
        if (e.target.closest(".attach-controls, .hand-move-controls, #handMoveToolbar")) return;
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

function attachTreeEcosystemPreview(slotEl, treeSlot, isMine) {
    slotEl.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse" || previewLockedByTouch) return;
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

previewEl.addEventListener("pointerdown", (e) => {
    if (!previewLockedByTouch) return;
    e.preventDefault();
    e.stopPropagation();
    hidePreview();
    suppressClickUntil = Date.now() + 350;
});

document.addEventListener("pointerdown", (e) => {
    if (previewEl.classList.contains("hidden")) return;
    if (e.target.closest("#cardPreview")) return;
    if (e.target.closest(".hand-move-controls, #handMoveToolbar")) return;

    if (previewLockedByTouch) {
        e.preventDefault();
        e.stopPropagation();
        hidePreview();
        suppressClickUntil = Date.now() + 350;
    } else if (e.pointerType !== "mouse") {
        hidePreview();
    }
}, true);

document.addEventListener("click", (e) => {
    if (Date.now() < suppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
        suppressClickUntil = 0;
    }
}, true);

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

    const key = e.key ? e.key.toLowerCase() : "";

    if (e.code === "Digit5" || e.code === "Numpad5" || key === "5" || key === "ř") {
        const clearBtn = document.getElementById("clearClearingBtn");
        if (clearBtn && !clearBtn.disabled) {
            e.preventDefault();
            clearBtn.click();
        }
        return;
    }

    if (!gameState || selectedHandIndex === null) return;

    if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveSelectedHandCard(-1);
        return;
    }
    if (e.key === "ArrowRight") {
        e.preventDefault();
        moveSelectedHandCard(1);
        return;
    }

    let btnId = null;

    if (e.code === "Digit1" || e.code === "Numpad1" || key === "1" || key === "+") {
        btnId = "playTreeBtn";
    } else if (e.code === "Digit2" || e.code === "Numpad2" || key === "2" || key === "ě") {
        btnId = "playSaplingBtn";
    } else if (e.code === "Digit3" || e.code === "Numpad3" || key === "3" || key === "š") {
        btnId = "discardToClearingBtn";
    } else if (e.code === "Digit4" || e.code === "Numpad4" || key === "4" || key === "č") {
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
    localHandOrder = null;
    clearPendingHandSync();
    updateUndoButton();

    botEnabled = !!document.getElementById("botModeCheckbox")?.checked;
    const p2Name = botEnabled ? "Bot (MCTS 15)" : "Soupeř";

    const includeAlps = document.getElementById("includeAlps").checked;
    const includeWoodlandEdge = document.getElementById("includeWoodlandEdge")?.checked || false;
    const includeCascadia = document.getElementById("includeCascadia")?.checked || false;
    const includePromo = document.getElementById("includePromo")?.checked || false;
    const includeCustom = document.getElementById("includeCustom")?.checked || false;
    const initial = buildDeck(includeAlps, includeWoodlandEdge, includePromo, includeCustom, includeCascadia);

    const startMsg = `${name} založil novou hru`;
    const newState = {
        includeAlps: includeAlps,
        includeWoodlandEdge: includeWoodlandEdge,
        includeCascadia: includeCascadia,
        includePromo: includePromo,
        includeCustom: includeCustom,
        humanJoined: false,
        botEnabled: botEnabled,
        winterCount: 0,
        tannenbaumReshuffled: false,
        lastAction: startMsg,
        actionLog: [makeLogEntry(startMsg, false)],
        deck: initial.deck,
        removedCards: initial.removedCards,
        clearing: [],
        p1: { name: name, hand: initial.p1Hand, forest: [], cave: 0 },
        p2: { name: p2Name, hand: initial.p2Hand, forest: [], cave: 0 }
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
    botEnabled = false;
    if (autoBotTimer) {
        clearTimeout(autoBotTimer);
        autoBotTimer = null;
    }
    undoHistory = [];
    localHandOrder = null;
    clearPendingHandSync();
    updateUndoButton();

    const joinMsg = `${name} se připojil ke hře`;
    db.ref("rooms/" + roomCode).update({
        "p2/name": name,
        humanJoined: true,
        botEnabled: false,
        lastAction: joinMsg
    }).then(() => {
        db.ref("rooms/" + roomCode + "/actionLog").transaction((curr) => {
            const list = normalizeLogList(curr);
            list.unshift(makeLogEntry(joinMsg, false));
            return list.slice(0, 12);
        });
        enterGame();
    });
});

function enterGame() {
    lobbyEl.classList.add("hidden");
    boardEl.classList.remove("hidden");
    document.getElementById("displayRoom").textContent = roomCode;
    syncBotUi();
    startListening();
}

function startListening() {
    db.ref("rooms/" + roomCode).on("value", (snapshot) => {
        const data = snapshot.val();
        if (!data) return;
        gameState = normalizeRoomState(data);
        if (gameState.humanJoined) {
            botEnabled = false;
            if (autoBotTimer) {
                clearTimeout(autoBotTimer);
                autoBotTimer = null;
            }
        }
        renderGame();
    });
}

function saveState() {
    if (!roomCode || !gameState) return;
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
    const myHandView = getMyHandView(me);

    if (selectedHandIndex !== null && selectedHandIndex >= myHandView.length) {
        selectedHandIndex = null;
    }

    const lastActionBarEl = document.getElementById("lastActionBar");
    const lastActionEl = document.getElementById("lastActionText");
    if (lastActionBarEl && lastActionEl) {
        const entries = normalizeLogList(gameState.actionLog, gameState.lastAction || "Zatím žádný tah.");

        lastActionEl.title = entries.map(e => (e.struck ? `~~${e.text}~~` : e.text)).join("\n");

        const renderEntries = (list) => {
            lastActionEl.innerHTML = "";
            list.forEach((entry, i) => {
                if (i > 0) {
                    lastActionEl.appendChild(document.createTextNode(" • "));
                }
                if (entry.struck) {
                    const span = document.createElement("span");
                    span.style.textDecoration = "line-through";
                    span.style.opacity = "0.65";
                    span.textContent = entry.text;
                    lastActionEl.appendChild(span);
                } else {
                    lastActionEl.appendChild(document.createTextNode(entry.text));
                }
            });
        };

        const visible = [...entries];
        renderEntries(visible);
        while (visible.length > 1 && lastActionBarEl.scrollWidth > lastActionBarEl.clientWidth) {
            visible.pop();
            renderEntries(visible);
        }
    }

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

    document.getElementById("myNameDisplay").textContent = `Tvůj les (${me.name})`;
    document.getElementById("opponentName").textContent = opp.name;
    document.getElementById("opponentHandCount").textContent = opp.hand.length;
    const oppCaveEl = document.getElementById("opponentCaveCount");
    if (oppCaveEl) oppCaveEl.textContent = opp.cave || 0;

    document.getElementById("deckCount").textContent = gameState.deck.length;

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
        img.addEventListener("click", (e) => {
            e.stopPropagation();
            runRoomTransaction((next, ctx) => {
                const player = next[ctx.role];
                player.hand = Array.isArray(player.hand) ? player.hand : [];
                next.clearing = Array.isArray(next.clearing) ? next.clearing : [];

                if (player.hand.length >= 10) return ctx.abort("Máš plnou ruku (max 10 karet)!");
                if (idx < 0 || idx >= next.clearing.length || next.clearing[idx] !== cardFile) {
                    return ctx.abort("Tuhle kartu už vzal někdo jiný.");
                }

                const [taken] = next.clearing.splice(idx, 1);
                player.hand.push(taken);
                appendLogToState(next, `${player.name} vzal z mýtiny: ${formatCardLabel(taken)}`);
                return next;
            }, { recordUndo: true, triggerBot: true });
        });
        clearingEl.appendChild(img);
    });

    const handEl = document.getElementById("myHand");
    handEl.innerHTML = "";
    document.getElementById("myHandCount").textContent = myHandView.length;
    myHandView.forEach((cardFile, idx) => {
        const isSelected = selectedHandIndex === idx;

        const wrap = document.createElement("div");
        wrap.className = "hand-card-wrap" + (isSelected ? " selected" : "");

        const img = document.createElement("img");
        img.src = `karty/${encodeURIComponent(cardFile)}`;
        img.className = "card-img" + (isSelected ? " selected" : "");
        attachPreview(img, cardFile);
        img.addEventListener("click", (e) => {
            e.stopPropagation();
            if (pendingHandOrderToSync) {
                flushHandOrderToFirebase();
            }
            selectedHandIndex = isSelected ? null : idx;
            renderGame();
        });
        wrap.appendChild(img);

        if (isSelected) {
            const moveControls = document.createElement("div");
            moveControls.className = "hand-move-controls";
            moveControls.innerHTML = `
                <button type="button" class="hand-move-btn" data-delta="-1" ${idx === 0 ? "disabled" : ""} title="Posunout doleva">◀</button>
                <button type="button" class="hand-move-btn" data-delta="1" ${idx === myHandView.length - 1 ? "disabled" : ""} title="Posunout doprava">▶</button>
            `;
            moveControls.querySelectorAll("button").forEach(btn => {
                btn.addEventListener("pointerdown", (e) => e.stopPropagation());
                btn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const delta = Number(btn.getAttribute("data-delta"));
                    moveSelectedHandCard(delta);
                });
            });
            wrap.appendChild(moveControls);
        }

        handEl.appendChild(wrap);
    });

    const selectedCard = (selectedHandIndex !== null && myHandView[selectedHandIndex] !== undefined)
        ? myHandView[selectedHandIndex]
        : null;
    const hasSel = selectedCard !== null;
    const canPlayAsTree = hasSel && !isSplitTreeCard(selectedCard);
    document.getElementById("playTreeBtn").disabled = !canPlayAsTree;
    const playSaplingBtn = document.getElementById("playSaplingBtn");
    if (playSaplingBtn) playSaplingBtn.disabled = !hasSel;
    document.getElementById("discardToClearingBtn").disabled = !hasSel;
    document.getElementById("addToCaveBtn").disabled = !hasSel;

    const handMoveToolbar = document.getElementById("handMoveToolbar");
    if (handMoveToolbar) handMoveToolbar.classList.toggle("hidden", !hasSel);

    const moveHandLeftBtn = document.getElementById("moveHandLeftBtn");
    const moveHandRightBtn = document.getElementById("moveHandRightBtn");
    if (moveHandLeftBtn) moveHandLeftBtn.disabled = !(hasSel && selectedHandIndex > 0);
    if (moveHandRightBtn) moveHandRightBtn.disabled = !(hasSel && selectedHandIndex < myHandView.length - 1);
    const myCaveEl = document.getElementById("myCaveCount");
    if (myCaveEl) myCaveEl.textContent = me.cave || 0;

    renderForest(document.getElementById("myForest"), me.forest, true);
    renderForest(document.getElementById("opponentForest"), opp.forest, false);
    syncBotUi();
}

function buildTreeSlotElement(treeSlot, isMine, withHoverPreview, unitScale = 1, treeIndex = -1) {
    const slotEl = document.createElement("div");
    slotEl.className = "tree-slot";

    const topCards = treeSlot.top || [];
    const bottomCards = treeSlot.bottom || [];
    const leftCards = treeSlot.left || [];
    const rightCards = treeSlot.right || [];

    const isScaled = unitScale !== 1;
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

    const treeImg = document.createElement("img");
    const displayTreeFile = slotHasMistletoe(treeSlot) ? "back.png" : treeSlot.tree;
    treeImg.src = `karty/${encodeURIComponent(displayTreeFile)}`;
    treeImg.className = "card-img tree-center";
    treeImg.style.left = `${padLeft}px`;
    treeImg.style.top = `${padTop}px`;
    applyCardStyle(treeImg);

    if (isMine && selectedHandIndex !== null && treeIndex >= 0) {
        const handIdx = selectedHandIndex;
        const savedOrder = Array.isArray(localHandOrder) ? [...localHandOrder] : null;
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
                const side = btn.getAttribute("data-side");
                clearHandSelection();
                runRoomTransaction((next, ctx) => {
                    const player = next[ctx.role];
                    player.hand = Array.isArray(player.hand) ? player.hand : [];
                    applySavedHandOrder(player, savedOrder);
                    player.forest = Array.isArray(player.forest) ? player.forest : [];
                    const targetSlot = player.forest[treeIndex];
                    if (!targetSlot) return ctx.abort("Strom už neexistuje.");
                    if (handIdx < 0 || handIdx >= player.hand.length) return ctx.abort("Vybraná karta už není v ruce.");

                    const [card] = player.hand.splice(handIdx, 1);
                    if (!targetSlot[side]) targetSlot[side] = [];
                    targetSlot[side].push(card);

                    const sideLabels = { top: "nahoru", bottom: "dolů", left: "vlevo", right: "vpravo" };
                    const cardName = formatCardLabel(card, side);
                    const treeMeta = getTreeLogMeta(targetSlot.tree);
                    appendLogToState(
                        next,
                        `${player.name} přiložil ${sideLabels[side] || side} ${treeMeta.to}: ${cardName}`
                    );

                    const lowerCard = card.toLowerCase();
                    if (lowerCard === "p5.png" && side === "right") {
                        next.removedCards = Array.isArray(next.removedCards) ? next.removedCards : [];
                        next.deck = Array.isArray(next.deck) ? next.deck : [];
                        if (next.removedCards.length < 10) {
                            ctx.alerts.push(`🐼 Panda červená: potřebuje 10 odložených karet (zbývá jen ${next.removedCards.length}).`);
                        } else {
                            const batch = next.removedCards.splice(0, 10);
                            next.deck.push(...batch);
                            appendLogToState(next, `${player.name}: Panda červená přidala 10 karet na balíček.`);
                            ctx.alerts.push("🐼 Panda červená přidala 10 odložených karet na vršek dobíracího balíčku.");
                        }
                    }

                    return next;
                }, { recordUndo: true, triggerBot: true });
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
    forestArray.forEach((treeSlot, idx) => {
        const slotEl = buildTreeSlotElement(treeSlot, isMine, true, 1, isMine ? idx : -1);
        container.appendChild(slotEl);
    });
}

// ==========================================
// 5. AKČNÍ TLAČÍTKA
// ==========================================

function moveSelectedHandCard(delta) {
    if (!gameState || selectedHandIndex === null || !roomCode) return;
    const player = gameState[myRole];
    if (!player) return;

    const currentHand = [...getMyHandView(player)];
    const fromIdx = selectedHandIndex;
    const toIdx = fromIdx + delta;
    if (fromIdx < 0 || toIdx < 0 || fromIdx >= currentHand.length || toIdx >= currentHand.length) return;

    [currentHand[fromIdx], currentHand[toIdx]] = [currentHand[toIdx], currentHand[fromIdx]];
    const nextOrder = [...currentHand];
    localHandOrder = nextOrder;
    selectedHandIndex = toIdx;
    renderGame();
    scheduleHandOrderSync(nextOrder, 5000);
}

document.getElementById("moveHandLeftBtn")?.addEventListener("click", () => moveSelectedHandCard(-1));
document.getElementById("moveHandRightBtn")?.addEventListener("click", () => moveSelectedHandCard(1));

document.getElementById("botToggleBtn")?.addEventListener("click", () => {
    if (gameState?.humanJoined) return;
    botEnabled = !botEnabled;
    if (!botEnabled && autoBotTimer) {
        clearTimeout(autoBotTimer);
        autoBotTimer = null;
    }
    syncBotUi();
});

document.getElementById("botTurnBtn")?.addEventListener("click", () => {
    runBotTurnNow({ roundsHorizon: 15, rolloutsPerAction: 24 });
});

document.getElementById("undoBtn").addEventListener("click", () => {
    if (undoHistory.length === 0 || !gameState) return;
    if (autoBotTimer) {
        clearTimeout(autoBotTimer);
        autoBotTimer = null;
    }
    const prevSnapshot = undoHistory[undoHistory.length - 1];
    const currentLog = normalizeLogList(gameState.actionLog, gameState.lastAction);
    const actorName = gameState[myRole]?.name || "Hráč";

    runRoomTransaction(() => {
        const restored = JSON.parse(JSON.stringify(prevSnapshot));
        const nextLog = currentLog.map(item => ({ ...item }));

        const targetIdx = nextLog.findIndex(
            item => !item.struck && !(item.text || "").includes("vrátil poslední akci")
        );
        if (targetIdx !== -1) {
            nextLog[targetIdx].struck = true;
        }

        const undoMsg = `${actorName} vrátil poslední akci`;
        nextLog.unshift(makeLogEntry(undoMsg, false));
        restored.actionLog = nextLog.slice(0, 12);
        restored.lastAction = undoMsg;
        return restored;
    }, { triggerBot: false }).then((res) => {
        if (res.committed) {
            undoHistory.pop();
            updateUndoButton();
        }
    });
});

document.getElementById("drawDeck").addEventListener("click", () => {
    if (!gameState) return;
    runRoomTransaction((next, ctx) => {
        next.deck = Array.isArray(next.deck) ? next.deck : [];
        if (next.deck.length === 0) return ctx.abort("Balíček je prázdný!");
        if ((next.winterCount || 0) >= 3) return ctx.abort("Už přišla třetí Zima, hra skončila!");

        const player = next[ctx.role];
        player.hand = Array.isArray(player.hand) ? player.hand : [];
        if (player.hand.length >= 10) return ctx.abort("Máš plnou ruku (max 10 karet)!");

        const res = drawNonWinterFromState(next, "Dobírání", ctx.alerts);
        if (res.gameOver) {
            ctx.alerts.push("❄️ Vyšla 3. karta ZIMA! Hra okamžitě končí, spočítejte body!");
            return next;
        }
        if (res.card) {
            player.hand.push(res.card);
            appendLogToState(next, `${player.name} dobral z balíčku`);
        }
        return next;
    }, { recordUndo: true, triggerBot: true });
});

document.getElementById("playTreeBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    const handIdx = selectedHandIndex;
    const savedOrder = Array.isArray(localHandOrder) ? [...localHandOrder] : null;
    clearHandSelection();

    runRoomTransaction((next, ctx) => {
        const player = next[ctx.role];
        player.hand = Array.isArray(player.hand) ? player.hand : [];
        applySavedHandOrder(player, savedOrder);
        player.forest = Array.isArray(player.forest) ? player.forest : [];
        const previewCard = player.hand[handIdx];
        if (!previewCard || isSplitTreeCard(previewCard)) {
            return ctx.abort("Tuto kartu nelze zasadit jako strom.");
        }

        const [card] = player.hand.splice(handIdx, 1);
        const isSplitCard = isSplitTreeCard(card);
        const treeFile = isSplitCard ? "back.png" : card;
        player.forest.push({ tree: treeFile, top: [], bottom: [], left: [], right: [] });

        const lowerCard = card.toLowerCase();
        const treeMeta = getTreeLogMeta(card);
        const kindLabel = treeMeta.isShrub ? "keř" : "strom";
        const plantMsg = lowerCard === "p30.png"
            ? `${player.name} postavil Lookout`
            : `${player.name} zasadil ${kindLabel} ${treeMeta.name}`;
        appendLogToState(next, plantMsg);

        const shouldFlipToClearing = !isSplitCard && (PROMO_FLIP_TREES.has(lowerCard) || !isEdgeTreeCard(lowerCard));

        if (shouldFlipToClearing && (next.winterCount || 0) < 3) {
            next.clearing = Array.isArray(next.clearing) ? next.clearing : [];
            const res = drawNonWinterFromState(next, "Otáčení na mýtinu", ctx.alerts);
            if (res.gameOver) {
                ctx.alerts.push("❄️ Při otáčení karty na mýtinu vyšla 3. karta ZIMA! Hra okamžitě končí, spočítejte body!");
                return next;
            }
            if (res.card) {
                next.clearing.push(res.card);
            }
        }

        if (lowerCard === "p30.png" && (next.winterCount || 0) < 3) {
            const peeked = [];
            for (let i = 0; i < 5; i++) {
                const res = drawNonWinterFromState(next, "Lookout", ctx.alerts);
                if (res.card) peeked.push(res.card);
                if (res.gameOver) {
                    next.clearing = Array.isArray(next.clearing) ? next.clearing : [];
                    next.clearing.push(...peeked);
                    ctx.alerts.push("❄️ Při efektu Lookout vyšla 3. karta ZIMA! Hra okamžitě končí, spočítejte body!");
                    return next;
                }
                if (!res.card) break;
            }
            if (peeked.length === 0) {
                appendLogToState(next, `${player.name} postavil Lookout (balíček prázdný)`);
                ctx.alerts.push("🗼 Lookout: dobírací balíček je prázdný.");
            } else {
                next.pendingLookout = peeked;
                ctx.setLookoutPeeked(peeked);
            }
        }

        return next;
    }, { recordUndo: true, triggerBot: true });
});

document.getElementById("playSaplingBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    const handIdx = selectedHandIndex;
    const savedOrder = Array.isArray(localHandOrder) ? [...localHandOrder] : null;
    clearHandSelection();

    runRoomTransaction((next, ctx) => {
        const player = next[ctx.role];
        player.hand = Array.isArray(player.hand) ? player.hand : [];
        applySavedHandOrder(player, savedOrder);
        player.forest = Array.isArray(player.forest) ? player.forest : [];
        if (handIdx < 0 || handIdx >= player.hand.length) return ctx.abort("Vybraná karta už není v ruce.");

        player.hand.splice(handIdx, 1);
        player.forest.push({ tree: "back.png", top: [], bottom: [], left: [], right: [] });
        appendLogToState(next, `${player.name} zasadil sazenici`);

        if ((next.winterCount || 0) < 3) {
            next.clearing = Array.isArray(next.clearing) ? next.clearing : [];
            const res = drawNonWinterFromState(next, "Otáčení na mýtinu", ctx.alerts);
            if (res.gameOver) {
                ctx.alerts.push("❄️ Při otáčení karty na mýtinu vyšla 3. karta ZIMA! Hra okamžitě končí, spočítejte body!");
                return next;
            }
            if (res.card) {
                next.clearing.push(res.card);
            }
        }

        return next;
    }, { recordUndo: true, triggerBot: true });
});

document.getElementById("discardToClearingBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    const handIdx = selectedHandIndex;
    const savedOrder = Array.isArray(localHandOrder) ? [...localHandOrder] : null;
    clearHandSelection();

    runRoomTransaction((next, ctx) => {
        const player = next[ctx.role];
        player.hand = Array.isArray(player.hand) ? player.hand : [];
        applySavedHandOrder(player, savedOrder);
        next.clearing = Array.isArray(next.clearing) ? next.clearing : [];
        if (handIdx < 0 || handIdx >= player.hand.length) return ctx.abort("Vybraná karta už není v ruce.");

        const [card] = player.hand.splice(handIdx, 1);
        next.clearing.push(card);
        appendLogToState(next, `${player.name} odhodil na mýtinu: ${formatCardLabel(card)}`);
        return next;
    }, { recordUndo: true, triggerBot: true });
});

document.getElementById("addToCaveBtn").addEventListener("click", () => {
    if (selectedHandIndex === null) return;
    const handIdx = selectedHandIndex;
    const savedOrder = Array.isArray(localHandOrder) ? [...localHandOrder] : null;
    clearHandSelection();

    runRoomTransaction((next, ctx) => {
        const player = next[ctx.role];
        player.hand = Array.isArray(player.hand) ? player.hand : [];
        applySavedHandOrder(player, savedOrder);
        if (handIdx < 0 || handIdx >= player.hand.length) return ctx.abort("Vybraná karta už není v ruce.");

        player.hand.splice(handIdx, 1);
        player.cave = (player.cave || 0) + 1;
        appendLogToState(next, `${player.name} uložil kartu do jeskyně`);
        return next;
    }, { recordUndo: true, triggerBot: true });
});

document.getElementById("clearClearingBtn").addEventListener("click", () => {
    if (!gameState) return;
    runRoomTransaction((next, ctx) => {
        next.clearing = [];
        appendLogToState(next, `${next[ctx.role].name} vymazal mýtinu`);
        return next;
    }, { recordUndo: true });
});

document.getElementById("newGameBtn").addEventListener("click", () => {
    if (!gameState) return;
    if (!confirm("Opravdu zamíchat všechny karty a rozdat znovu?")) return;
    undoHistory = [];
    localHandOrder = null;
    clearPendingHandSync();
    updateUndoButton();

    runRoomTransaction((next, ctx) => {
        const initial = buildDeck(
            next.includeAlps,
            next.includeWoodlandEdge,
            next.includePromo,
            next.includeCustom,
            next.includeCascadia
        );
        const resetMsg = `${next[ctx.role].name} spustil nové rozdání`;
        const keepBot = !next.humanJoined && next.p2?.name === "Bot (MCTS 15)";
        next.botEnabled = keepBot ? !!next.botEnabled : false;
        next.winterCount = 0;
        next.tannenbaumReshuffled = false;
        next.deck = initial.deck;
        next.removedCards = initial.removedCards;
        next.clearing = [];
        delete next.struckLogs;
        delete next.pendingLookout;
        delete next.persistent;
        next.p1.hand = initial.p1Hand;
        next.p1.forest = [];
        next.p1.cave = 0;
        next.p2.hand = initial.p2Hand;
        next.p2.forest = [];
        next.p2.cave = 0;
        next.actionLog = [makeLogEntry(resetMsg, false)];
        next.lastAction = resetMsg;
        return next;
    });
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
                <div class="score-summary-row"><span>🍙 Jeskyně</span><strong>${score.cave}</strong></div>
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

document.getElementById("scoreModal").addEventListener("click", (e) => {
    if (e.target.id === "scoreModal") {
        e.currentTarget.classList.add("hidden");
    }
});

window.addEventListener("pagehide", () => {
    flushHandOrderToFirebase();
});

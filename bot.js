// ==========================================
// MONTE CARLO BOT (15 KOL) – SMÍŠENÝ LES
// Včetně efektů karet (mimo bonusy), řetězení a trvalých efektů
// ==========================================
(function () {
    const CARD_COSTS = {
        "Svišť": 1, "Kamzík": 1, "Tetřev": 1, "Zajíc bělák": 0, "Kozorožec": 3,
        "Netopýr Saviův": 1, "Jasoň alpský": 0, "Stroček trubkovitý": 2, "Plesnivec alpský": 1,
        "Borůvka": 1, "Čolek": 1, "Orel": 1, "Orlosup": 1, "Hořec": 0, "Krkavec": 1,
        "Bez": 2, "Líska": 2, "Trnka": 2, "Babočka síťkovaná": 0, "Náprstník": 0,
        "Kopřiva": 0, "Kobylka": 1, "Hryzec": 2, "Straka": 1, "Slavík": 1,
        "Sova pálená": 2, "Prase divoké (♀)": 2, "Včelí roj": 1, "Zubr": 3,
        "Kočka divoká": 1, "Netopýr hvízdavý": 1, "Sele": 0, "Tipuloidea": 1, "Tchoř": 2,
        "Borovice limba": 2, "Borovice": 1, "Bříza": 0, "Buk": 1, "Zajíc": 0,
        "Jezevec": 1, "Vrápenec velký": 1, "Liška": 2, "Mýval": 1, "Prase divoké": 2,
        "Netopýr ušatý": 1, "Srnec": 2, "Netopýr černý": 1, "Medvěd": 3, "Kuna": 1,
        "Jelen": 2, "Rys": 1, "Komár": 0, "Drvodělka": 1, "Daněk": 2, "Plch": 1,
        "Vlk": 3, "Netopýr velkouchý": 1, "Jestřáb": 2, "Mech": 0, "Strakapoud": 1,
        "Mravenec": 1, "Pěnkava": 1, "Puštík": 2, "Roháč": 2, "Perleťovec stříbropásek": 0,
        "Mlok": 1, "Batolec duhový": 0, "Želva": 2, "Babočka osiková": 0, "Babočka jilmová": 0,
        "Hýl": 1, "Rosnička": 0, "Ropucha": 0, "Sojka": 1, "Kapradina": 1, "Jahodník": 0,
        "Ostružiník": 0, "Světluška": 0, "Ježek": 1, "Babočka paví oko": 0, "Veverka": 0,
        "Liška obecná": 2, "Krtek": 2, "Muchomůrka červená": 2, "Hřib": 2, "Bedla": 2,
        "Dub": 2, "Javor": 2, "Jedle": 2, "Los": 1, "Hovnivál": 1, "Kojot": 2,
        "Dikobraz": 1, "Puma": 1, "Lasice": 2, "Kolibřík": 1, "Smrž": 2, "Koniklec": 1,
        "Brusinka": 1, "Čmelák": 2, "Orel bělohlavý": 2, "Sojka stellerova": 0, "Šťavel": 2,
        "Papuchalk": 2, "Kaštan": 1, "Lípa": 1, "Modřín": 1, "Bříza Pýřitá": 0,
        "Bramborníček": 1, "Netopýr Dürerův": 1, "Palma": 1, "Panda červená": 1,
        "Červenka": 1, "Bizon": 3, "Čáp bílý": 2, "Kardinál červený": 1, "Světluška sayova": 0,
        "Ženetka": 1, "Kukačka": 1, "Wapiti": 3, "Troll": 1, "Jmelí": 0, "Tulipán lesní": 0,
        "Meeps": 1, "Dub cer": 1, "Oh Tannenbaum": 2, "Liška polární": 2, "Sobol": 1,
        "Straka australská": 1, "Ježura australská": 1, "Památná Lípa": 1, "Kanadský javor": 2,
        "Arara-Azuil": 2, "Guaraná": 1, "Čáp černý": 2, "Rys iberský": 1, "Ovce": 2,
        "Loupežník": 2, "Dracula": 2, "Paeonia": 0, "Cikáda": 2, "Karkulka": 1,
        "Velký, zlý vlk": 3, "Gibon": 2, "Pita": 1, "Kolpík růžový": 1, "Aligátor americký": 3,
        "Žluťásek řešetlákový": 0, "Zábělník bahenní": 1, "Sojka Chocholatá": 1, "Bobr": 2,
        "Lookout": 2, "Sekvoj": 2, "Ledňáček": 2, "Křižák": 1, "Zerav obrovský": 1
    };

    const EFFECT_DRAW_1 = new Set([
        "Plesnivec alpský", "Krkavec", "Borovice limba", "Bříza", "Buk", "Kuna",
        "Strakapoud", "Puštík", "Želva", "Kapradina", "Los", "Hovnivál", "Kolibřík",
        "Koniklec", "Bříza Pýřitá", "Bramborníček", "Červenka", "Ženetka",
        "Straka australská", "Guaraná", "Čáp černý", "Ovce", "Aligátor americký"
    ]);
    const EFFECT_EXTRA_TURN = new Set(["Kozorožec", "Zubr", "Sojka", "Bizon", "Čáp bílý"]);
    const EFFECT_CLEAR_CLEARING_AFTER = new Set(["Prase divoké (♀)"]);

    const BONUS_EXTRA_TURNS = new Set(["Borovice", "Dub", "Medvěd", "Vlk", "Kozorožec", "Wapiti", "Velký, zlý vlk"]);
    const BONUS_DRAW_1 = new Set(["Srnec", "Ježek", "Plesnivec alpský", "Borovice limba", "Lasice", "Papuchalk", "Čáp černý", "Ovce", "Loupežník", "Aligátor americký"]);
    const BONUS_DRAW_2 = new Set(["Daněk", "Puštík", "Kolibřík", "Guaraná"]);

    function cloneState(s) {
        return JSON.parse(JSON.stringify(s));
    }

    function ensureSimMeta(state) {
        state.persistent = state.persistent || {
            p1: { alpineDraw: false, plantDraw: false, batDraw: false, butterflyDraw: false, treeDraw: false, pawDraw: false, topDraw: 0, bottomDraw: 0, cascadiaDraw: false },
            p2: { alpineDraw: false, plantDraw: false, batDraw: false, butterflyDraw: false, treeDraw: false, pawDraw: false, topDraw: 0, bottomDraw: 0, cascadiaDraw: false }
        };
        state.removedCards = state.removedCards || [];
        state.clearing = state.clearing || [];
        state.deck = state.deck || [];
    }

    function getCardNamesInFile(file) {
        const info = typeof CARD_DB !== "undefined" ? CARD_DB[file] : null;
        if (!info) return [];
        if (info.split === "full") return info.name ? [info.name] : [];
        return ["top", "bottom", "left", "right"]
            .map(side => info[side]?.name)
            .filter(Boolean);
    }

    function fileMatchesCategory(file, category) {
        const names = getCardNamesInFile(file);
        if (!names.length) return false;
        const lists = {
            plant: typeof PLANT_NAMES !== "undefined" ? PLANT_NAMES : [],
            bat: typeof BAT_NAMES !== "undefined" ? BAT_NAMES : [],
            butterfly: typeof BUTTERFLY_NAMES !== "undefined" ? BUTTERFLY_NAMES : [],
            bird: typeof BIRD_NAMES !== "undefined" ? BIRD_NAMES : [],
            paw: typeof PAW_NAMES !== "undefined" ? PAW_NAMES : [],
            lizard: typeof LIZARD_NAMES !== "undefined" ? LIZARD_NAMES : [],
            insect: typeof INSECT_NAMES !== "undefined" ? INSECT_NAMES : [],
            antler: typeof ANTLER_NAMES !== "undefined" ? ANTLER_NAMES : [],
            hoofed: typeof HOOFED_NAMES !== "undefined" ? HOOFED_NAMES : [],
            mushroom: typeof MUSHROOM_NAMES !== "undefined" ? MUSHROOM_NAMES : []
        };
        if (category === "tree") return typeof CARD_DB !== "undefined" && CARD_DB[file]?.split === "full";
        if (category === "alpine") return typeof isAlpineCard === "function" && isAlpineCard(file);
        if (category === "cascadia") return typeof isCascadiaCard === "function" && isCascadiaCard(file);
        const arr = lists[category] || [];
        return names.some(n => arr.includes(n));
    }

    function drawSimCard(state, playerKey) {
        const player = state[playerKey];
        if (!player || player.hand.length >= 10) return false;
        while (state.deck.length > 0) {
            const card = state.deck.pop();
            if (card === "zima x3.png") {
                state.winterCount = (state.winterCount || 0) + 1;
                if (state.winterCount >= 3) {
                    const hasTannenbaum = (state.p1.forest || []).concat(state.p2.forest || [])
                        .some(slot => slot.tree === "p15.png");
                    if (hasTannenbaum && !state.tannenbaumReshuffled) {
                        state.tannenbaumReshuffled = true;
                        state.winterCount = 2;
                        state.deck.push("zima x3.png");
                        continue;
                    }
                    state.gameOver = true;
                    return false;
                }
                continue;
            }
            player.hand.push(card);
            return true;
        }
        return false;
    }

    function countForestCategory(forest, category) {
        let total = 0;
        for (const slot of forest || []) {
            if (slot.tree && fileMatchesCategory(slot.tree, category)) total++;
            for (const side of ["top", "bottom", "left", "right"]) {
                for (const f of slot[side] || []) {
                    if (fileMatchesCategory(f, category)) total++;
                }
            }
        }
        return total;
    }

    function findFreeAttachment(state, playerKey, category) {
        const forest = state[playerKey].forest || [];
        for (let t = 0; t < forest.length; t++) {
            const slot = forest[t];
            for (const side of ["top", "bottom", "left", "right"]) {
                if ((slot[side] || []).length === 0) {
                    return { treeIndex: t, side };
                }
            }
        }
        return null;
    }

    function freePlayFromHandByCategory(state, playerKey, category, limit = 1) {
        const player = state[playerKey];
        let placed = 0;
        for (let i = player.hand.length - 1; i >= 0 && placed < limit; i--) {
            const card = player.hand[i];
            if (!fileMatchesCategory(card, category)) continue;
            const target = findFreeAttachment(state, playerKey, category);
            if (!target) break;
            const info = typeof CARD_DB !== "undefined" ? CARD_DB[card] : null;
            if (!info || info.split === "full") continue;
            const validSide = info[target.side]?.name ? target.side : ["top", "bottom", "left", "right"].find(s => info[s]?.name);
            if (!validSide) continue;
            player.hand.splice(i, 1);
            player.forest[target.treeIndex][validSide] = player.forest[target.treeIndex][validSide] || [];
            player.forest[target.treeIndex][validSide].push(card);
            placed++;
        }
        return placed;
    }

    function registerPersistentEffect(state, playerKey, name) {
        ensureSimMeta(state);
        const p = state.persistent[playerKey];
        if (name === "Stroček trubkovitý") p.alpineDraw = true;
        else if (name === "Bez") p.plantDraw = true;
        else if (name === "Líska") p.batDraw = true;
        else if (name === "Trnka") p.butterflyDraw = true;
        else if (name === "Liška obecná") p.treeDraw = true;
        else if (name === "Muchomůrka červená") p.pawDraw = true;
        else if (name === "Hřib") p.topDraw = Math.min(2, p.topDraw + 1);
        else if (name === "Bedla") p.bottomDraw = Math.min(2, p.bottomDraw + 1);
        else if (name === "Smrž") p.cascadiaDraw = true;
    }

    function applyTriggeredPersistentDraws(state, playerKey, cardFile, actionType, side) {
        ensureSimMeta(state);
        const p = state.persistent[playerKey];
        if (p.alpineDraw && typeof isAlpineCard === "function" && isAlpineCard(cardFile)) drawSimCard(state, playerKey);
        if (p.cascadiaDraw && typeof isCascadiaCard === "function" && isCascadiaCard(cardFile)) drawSimCard(state, playerKey);
        if (p.plantDraw && fileMatchesCategory(cardFile, "plant")) drawSimCard(state, playerKey);
        if (p.batDraw && fileMatchesCategory(cardFile, "bat")) drawSimCard(state, playerKey);
        if (p.butterflyDraw && fileMatchesCategory(cardFile, "butterfly")) drawSimCard(state, playerKey);
        if (p.treeDraw && actionType === "play_tree") drawSimCard(state, playerKey);
        if (p.pawDraw && fileMatchesCategory(cardFile, "paw")) drawSimCard(state, playerKey);
        if (actionType === "attach" && side === "top") {
            for (let i = 0; i < p.topDraw; i++) drawSimCard(state, playerKey);
        }
        if (actionType === "attach" && side === "bottom") {
            for (let i = 0; i < p.bottomDraw; i++) drawSimCard(state, playerKey);
        }
    }

    function applyCardEffectSim(state, playerKey, name, cardFile) {
        const player = state[playerKey];
        const oppKey = playerKey === "p1" ? "p2" : "p1";
        let extraTurns = 0;

        if (EFFECT_DRAW_1.has(name)) drawSimCard(state, playerKey);
        if (EFFECT_EXTRA_TURN.has(name)) extraTurns += 1;

        if (name === "Sova pálená" && countForestCategory(player.forest, "bat") >= 1) extraTurns += 1;
        if (name === "Tetřev" || name === "Kanadský javor") freePlayFromHandByCategory(state, playerKey, "plant", 1);
        if (name === "Borůvka") freePlayFromHandByCategory(state, playerKey, "lizard", 1);
        if (name === "Hořec") freePlayFromHandByCategory(state, playerKey, "butterfly", 1);
        if (name === "Kobylka" || name === "Palma" || name === "Jmelí") freePlayFromHandByCategory(state, playerKey, "bird", 1);
        if (name === "Brusinka") freePlayFromHandByCategory(state, playerKey, "tree", 1);
        if (name === "Tipuloidea" || name === "Komár") freePlayFromHandByCategory(state, playerKey, "bat", 99);

        if (name === "Straka" || name === "Kočka divoká") {
            if (state.clearing.length > 0 && player.hand.length < 10) {
                player.hand.push(state.clearing.shift());
            }
        }
        if (name === "Včelí roj") {
            const kept = [];
            for (const f of state.clearing) {
                if (fileMatchesCategory(f, "plant") || fileMatchesCategory(f, "tree")) {
                    player.cave = (player.cave || 0) + 1;
                } else {
                    kept.push(f);
                }
            }
            state.clearing = kept;
        }
        if (name === "Mýval") {
            const toCave = Math.min(2, player.hand.length);
            for (let i = 0; i < toCave; i++) {
                player.hand.pop();
                player.cave = (player.cave || 0) + 1;
                drawSimCard(state, playerKey);
            }
        }
        if (name === "Liška") {
            const hares = countForestCategory(player.forest, "paw");
            for (let i = 0; i < Math.min(hares, 3); i++) drawSimCard(state, playerKey);
        }
        if (name === "Vlk" || name === "Kojot") {
            const antlers = countForestCategory(player.forest, "antler");
            for (let i = 0; i < Math.min(antlers, 3); i++) drawSimCard(state, playerKey);
        }
        if (name === "Los") {
            drawSimCard(state, playerKey);
            const kept = [];
            for (const f of state.clearing) {
                if (fileMatchesCategory(f, "hoofed")) player.cave = (player.cave || 0) + 1;
                else kept.push(f);
            }
            state.clearing = kept;
        }
        if (name === "Puma") {
            const kept = [];
            for (const f of state.clearing) {
                if (fileMatchesCategory(f, "paw")) player.cave = (player.cave || 0) + 1;
                else kept.push(f);
            }
            state.clearing = kept;
        }
        if (name === "Troll" && state[oppKey].hand.length > 0) {
            state.clearing.push(state[oppKey].hand.pop());
        }
        if (name === "Panda červená" && state.removedCards.length >= 10) {
            state.deck.push(...state.removedCards.splice(0, 10));
        }
        if (name === "Medvěd") {
            player.cave = (player.cave || 0) + state.clearing.length;
            state.clearing = [];
        }
        if (name === "Krtek") {
            // Okamžité zahrání 1 další levné karty z ruky
            const idx = player.hand.findIndex(f => (CARD_COSTS[getCardNamesInFile(f)[0]] ?? 1) === 0);
            if (idx >= 0) {
                const extraCard = player.hand.splice(idx, 1)[0];
                const info = typeof CARD_DB !== "undefined" ? CARD_DB[extraCard] : null;
                if (info?.split === "full") {
                    player.forest.push({ tree: extraCard, top: [], bottom: [], left: [], right: [] });
                } else {
                    const target = findFreeAttachment(state, playerKey);
                    if (target) {
                        player.forest[target.treeIndex][target.side] = player.forest[target.treeIndex][target.side] || [];
                        player.forest[target.treeIndex][target.side].push(extraCard);
                    }
                }
            }
        }
        if (EFFECT_CLEAR_CLEARING_AFTER.has(name)) {
            state.clearing = [];
        }

        registerPersistentEffect(state, playerKey, name);
        return extraTurns;
    }

    function getPlayableOptions(file) {
        if (!file || file === "back.png") return [{ kind: "sapling", cost: 0 }];
        const info = typeof CARD_DB !== "undefined" ? CARD_DB[file] : null;
        const opts = [{ kind: "sapling", cost: 0 }];
        if (!info) return opts;
        if (info.split === "full") {
            opts.push({ kind: "tree", cost: CARD_COSTS[info.name] ?? 1, name: info.name, color: info.color });
            return opts;
        }
        ["top", "bottom", "left", "right"].forEach(side => {
            if (info[side]?.name) {
                opts.push({
                    kind: "attach",
                    side,
                    cost: CARD_COSTS[info[side].name] ?? 1,
                    name: info[side].name,
                    color: info[side].color
                });
            }
        });
        return opts;
    }

    function canShareSlot(slot, side, cardName) {
        const list = slot[side] || [];
        if (list.length === 0) return true;
        if (side === "bottom" && cardName === "Ropucha") {
            return list.filter(f => CARD_DB[f]?.bottom?.name === "Ropucha").length < 2;
        }
        if ((side === "left" || side === "right") && (cardName === "Zajíc" || cardName === "Zajíc bělák")) {
            return true;
        }
        return false;
    }

    function enumerateActions(state, playerKey) {
        const player = state[playerKey];
        const hand = player.hand || [];
        const forest = player.forest || [];
        const actions = [];

        if (hand.length < 10) {
            if (state.deck.length > 0) actions.push({ type: "draw_deck" });
            if ((state.clearing || []).length > 0) actions.push({ type: "draw_clearing", index: 0 });
        }

        for (let i = 0; i < hand.length; i++) {
            const card = hand[i];
            for (const opt of getPlayableOptions(card)) {
                if (opt.cost >= hand.length) continue;
                if (opt.kind === "tree") {
                    actions.push({ type: "play_tree", handIndex: i, cost: opt.cost, name: opt.name, color: opt.color });
                } else if (opt.kind === "sapling") {
                    actions.push({ type: "play_sapling", handIndex: i, cost: 0 });
                } else if (opt.kind === "attach") {
                    for (let t = 0; t < forest.length; t++) {
                        if (canShareSlot(forest[t], opt.side, opt.name)) {
                            actions.push({
                                type: "attach",
                                handIndex: i,
                                treeIndex: t,
                                side: opt.side,
                                cost: opt.cost,
                                name: opt.name,
                                color: opt.color
                            });
                        }
                    }
                }
            }
            actions.push({ type: "cave", handIndex: i });
        }
        return actions;
    }

    function applyActionSim(state, playerKey, action, fromBonusChain = false) {
        ensureSimMeta(state);
        const player = state[playerKey];

        if (action.type === "draw_deck") {
            drawSimCard(state, playerKey);
            return 0;
        }
        if (action.type === "draw_clearing") {
            if (state.clearing.length > 0 && player.hand.length < 10) {
                player.hand.push(state.clearing.shift());
            }
            return 0;
        }
        if (action.type === "cave") {
            if (action.handIndex < player.hand.length) {
                player.hand.splice(action.handIndex, 1);
                player.cave = (player.cave || 0) + 1;
            }
            return 0;
        }

        const card = player.hand[action.handIndex];
        if (!card) return 0;

        const cost = fromBonusChain ? 0 : (action.cost || 0);
        const removeIds = [action.handIndex];
        for (let i = 0; i < player.hand.length && removeIds.length < 1 + cost; i++) {
            if (i !== action.handIndex) removeIds.push(i);
        }
        if (removeIds.length < 1 + cost) return 0;

        removeIds.sort((a, b) => b - a);
        for (const idx of removeIds) {
            const [removed] = player.hand.splice(idx, 1);
            if (idx !== action.handIndex) state.clearing.push(removed);
        }

        let extraTurns = 0;
        if (action.type === "play_tree") {
            player.forest.push({ tree: card, top: [], bottom: [], left: [], right: [] });
            if (state.deck.length > 0) state.clearing.push(state.deck.pop());
        } else if (action.type === "play_sapling") {
            player.forest.push({ tree: "back.png", top: [], bottom: [], left: [], right: [] });
            if (state.deck.length > 0) state.clearing.push(state.deck.pop());
        } else if (action.type === "attach") {
            const slot = player.forest[action.treeIndex];
            if (!slot) return 0;
            slot[action.side] = slot[action.side] || [];
            slot[action.side].push(card);
        }

        // Pravidlo: karta vyložená přes bonus jiné karty nemá ani efekt, ani bonus
        if (!fromBonusChain && action.name) {
            applyTriggeredPersistentDraws(state, playerKey, card, action.type, action.side);
            extraTurns += applyCardEffectSim(state, playerKey, action.name, card);
            if (BONUS_DRAW_1.has(action.name)) drawSimCard(state, playerKey);
            if (BONUS_DRAW_2.has(action.name)) {
                drawSimCard(state, playerKey);
                drawSimCard(state, playerKey);
            }
            if (BONUS_EXTRA_TURNS.has(action.name)) extraTurns += 1;
        }

        if (state.clearing.length >= 10) state.clearing = [];
        return extraTurns;
    }

    function pickHeuristicAction(state, playerKey, actions) {
        if (!actions.length) return null;
        const weighted = actions.map(a => {
            let w = 1;
            if (a.type === "attach") w = 6;
            else if (a.type === "play_tree") w = 5;
            else if (a.type === "play_sapling") w = 3;
            else if (a.type === "draw_deck" || a.type === "draw_clearing") w = 2.5;
            else if (a.type === "cave") w = 0.4;
            return { a, w };
        });
        const totalW = weighted.reduce((acc, x) => acc + x.w, 0);
        let r = Math.random() * totalW;
        for (const item of weighted) {
            r -= item.w;
            if (r <= 0) return item.a;
        }
        return weighted[weighted.length - 1].a;
    }

    function simulateRollout(rootState, botKey, firstAction, roundsHorizon = 15) {
        const state = cloneState(rootState);
        const oppKey = botKey === "p1" ? "p2" : "p1";

        while (state[oppKey].hand.length < 4 && state.deck.length > 0) {
            state[oppKey].hand.push(state.deck.pop());
        }

        const firstActions = enumerateActions(state, botKey);
        const matchedFirst = firstActions.find(a =>
            a.type === firstAction.type &&
            a.handIndex === firstAction.handIndex &&
            a.treeIndex === firstAction.treeIndex &&
            a.side === firstAction.side
        ) || firstActions[0];

        let botExtra = matchedFirst ? applyActionSim(state, botKey, matchedFirst, false) : 0;

        for (let round = 1; round < roundsHorizon && !state.gameOver; round++) {
            const oppAct = pickHeuristicAction(state, oppKey, enumerateActions(state, oppKey));
            if (oppAct) applyActionSim(state, oppKey, oppAct, false);
            if (state.gameOver) break;

            let turnsToPlay = 1 + botExtra;
            botExtra = 0;
            while (turnsToPlay > 0 && !state.gameOver) {
                const botAct = pickHeuristicAction(state, botKey, enumerateActions(state, botKey));
                if (!botAct) break;
                botExtra += applyActionSim(state, botKey, botAct, false);
                turnsToPlay--;
            }
        }

        if (typeof calculateScore !== "function") return 0;
        const myScore = calculateScore(state[botKey].forest, state[botKey].cave, state[oppKey].forest).total;
        const oppScore = calculateScore(state[oppKey].forest, state[oppKey].cave, state[botKey].forest).total;
        return myScore - oppScore;
    }

    async function chooseBestActionMonteCarlo(rootState, botKey, options = {}) {
        const roundsHorizon = options.roundsHorizon ?? 15;
        const rolloutsPerAction = options.rolloutsPerAction ?? 24;
        const maxCandidates = options.maxCandidates ?? 14;

        const actions = enumerateActions(rootState, botKey);
        if (!actions.length) return null;

        const candidates = actions
            .map(a => ({
                a,
                h: a.type === "attach" ? 10 : a.type === "play_tree" ? 8 : a.type === "play_sapling" ? 5 : (a.type === "cave" ? 1 : 4)
            }))
            .sort((x, y) => y.h - x.h)
            .slice(0, maxCandidates)
            .map(x => x.a);

        let bestAction = candidates[0];
        let bestAvgMargin = -Infinity;

        for (let i = 0; i < candidates.length; i++) {
            const act = candidates[i];
            let sumMargin = 0;
            for (let r = 0; r < rolloutsPerAction; r++) {
                sumMargin += simulateRollout(rootState, botKey, act, roundsHorizon);
            }
            const avg = sumMargin / rolloutsPerAction;
            if (avg > bestAvgMargin) {
                bestAvgMargin = avg;
                bestAction = act;
            }
            if (i % 3 === 0) await new Promise(resolve => setTimeout(resolve, 0));
        }

        return { action: bestAction, expectedMargin: Number(bestAvgMargin.toFixed(2)) };
    }

    async function executeBotTurn(botKey = "p2", options = {}) {
        if (!roomCode || !gameState || isMutatingRoom) return null;
        const snapshot = cloneState(gameState);
        const decision = await chooseBestActionMonteCarlo(snapshot, botKey, options);
        if (!decision || !decision.action) return null;

        const act = decision.action;
        await runRoomTransaction((next, ctx) => {
            const player = next[botKey];
            player.hand = player.hand || [];
            player.forest = player.forest || [];
            next.clearing = next.clearing || [];
            next.deck = next.deck || [];

            if (act.type === "draw_deck") {
                const res = drawNonWinterFromState(next, "Bot MCTS", ctx.alerts);
                if (res.card && player.hand.length < 10) player.hand.push(res.card);
                appendLogToState(next, `🤖 ${player.name} dobral z balíčku (MCTS ${decision.expectedMargin >= 0 ? "+" : ""}${decision.expectedMargin})`);
            } else if (act.type === "draw_clearing" && next.clearing.length > 0 && player.hand.length < 10) {
                player.hand.push(next.clearing.shift());
                appendLogToState(next, `🤖 ${player.name} vzal z mýtiny`);
            } else if (act.type === "cave" && player.hand[act.handIndex]) {
                player.hand.splice(act.handIndex, 1);
                player.cave = (player.cave || 0) + 1;
                appendLogToState(next, `🤖 ${player.name} uložil kartu do jeskyně`);
            } else if (act.type === "play_sapling" && player.hand[act.handIndex]) {
                player.hand.splice(act.handIndex, 1);
                player.forest.push({ tree: "back.png", top: [], bottom: [], left: [], right: [] });
                const res = drawNonWinterFromState(next, "Bot MCTS", ctx.alerts);
                if (res.card) next.clearing.push(res.card);
                appendLogToState(next, `🤖 ${player.name} zasadil sazenici`);
            } else if (act.type === "play_tree" && player.hand[act.handIndex]) {
                const [card] = player.hand.splice(act.handIndex, 1);
                for (let c = 0; c < (act.cost || 0) && player.hand.length > 0; c++) {
                    next.clearing.push(player.hand.shift());
                }
                player.forest.push({ tree: card, top: [], bottom: [], left: [], right: [] });
                const res = drawNonWinterFromState(next, "Bot MCTS", ctx.alerts);
                if (res.card) next.clearing.push(res.card);
                appendLogToState(next, `🤖 ${player.name} zasadil ${formatCardLabel(card)}`);
            } else if (act.type === "attach" && player.hand[act.handIndex] && player.forest[act.treeIndex]) {
                const [card] = player.hand.splice(act.handIndex, 1);
                for (let c = 0; c < (act.cost || 0) && player.hand.length > 0; c++) {
                    next.clearing.push(player.hand.shift());
                }
                const slot = player.forest[act.treeIndex];
                slot[act.side] = slot[act.side] || [];
                slot[act.side].push(card);
                appendLogToState(next, `🤖 ${player.name} přiložil ${formatCardLabel(card, act.side)}`);
            }

            if (next.clearing.length >= 10) next.clearing = [];
            return next;
        }, { recordUndo: true });

        return decision;
    }

    window.MixedForestBot = {
        chooseBestActionMonteCarlo,
        executeBotTurn
    };
})();
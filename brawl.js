// =====================================
// BRAWL SYSTEM — UI + LOGIC
// =====================================

// Selected triop for battle
let selectedTriop = null;

// Enemy triop (bot or real player)
let enemyTriop = null;

// HP values
let yourHP = 100;
let enemyHP = 100;

// Searching flag for player matchmaking
let searching = false;

// WebSocket connection
let socket = null;

// =====================================
// CONNECT TO MULTIPLAYER SERVER
// =====================================

// IMPORTANT: Replace this with your Render WebSocket URL
const SERVER_URL = "wss://triop-brawl-server.onrender.com"

function connectToServer() {
    socket = new WebSocket(SERVER_URL);

    socket.onopen = () => {
        console.log("Connected to Triop Brawl server");
    };

    socket.onmessage = (event) => {
        const data = JSON.parse(event.data);

        switch (data.type) {

            case "searching":
                console.log("Server: searching...");
                break;

            case "match_start":
                enemyTriop = TRIOPS.find(t => t.id === data.enemyTriop.id);
                beginBattle("Online Player");
                break;

            case "enemy_move":
                enemyUseMove(data.move);
                break;

            case "opponent_left":
                logBattle("Opponent disconnected.");
                break;
        }
    };

    socket.onclose = () => {
        console.log("Disconnected from server");
    };
}

// Connect immediately
connectToServer();

// =====================================
// OPEN / CLOSE BRAWL MENU
// =====================================

function openBrawlMenu() {
    document.getElementById("brawl-overlay").classList.remove("hidden");
    showBrawlStep("select");
    renderBrawlTriopList();
}

function closeBrawlMenu() {
    document.getElementById("brawl-overlay").classList.add("hidden");
    searching = false;
}

// =====================================
// STEP SWITCHER
// =====================================

function showBrawlStep(step) {
    const steps = ["select", "mode", "loading", "battle"];
    steps.forEach(s => {
        document.getElementById("brawl-step-" + s).classList.add("hidden");
    });
    document.getElementById("brawl-step-" + step).classList.remove("hidden");
}

// =====================================
// STEP 1 — SELECT TRIOP
// =====================================

function renderBrawlTriopList() {
    const list = document.getElementById("brawl-triop-list");
    list.innerHTML = "";

    TRIOPS.forEach(t => {
        const card = document.createElement("div");
        card.className = "triop-card";
        if (t.rarity === "Legendary" || t.rarity === "Epic") card.classList.add("rare");

        card.innerHTML = `
            <img src="${t.image}">
            <div class="triop-card-name">${t.name}</div>
            <div class="triop-card-type">${t.type} • ${t.rarity}</div>
        `;

        card.onclick = () => {
            selectedTriop = t;
            showBrawlStep("mode");
        };

        list.appendChild(card);
    });
}

// =====================================
// STEP 2 — MODE SELECT
// =====================================

function startBotMatch() {
    if (!selectedTriop) return;

    enemyTriop = TRIOPS[Math.floor(Math.random() * TRIOPS.length)];

    showBrawlLoading("Starting Bot Battle...", "Preparing bot opponent…");

    setTimeout(() => {
        beginBattle("Bot " + enemyTriop.name);
    }, 1200);
}

function startPlayerSearch() {
    if (!selectedTriop) return;

    searching = true;

    showBrawlLoading("Searching for Player...", "Looking for an opponent…");

    socket.send(JSON.stringify({
        type: "queue",
        triop: selectedTriop
    }));
}

// =====================================
// STEP 3 — LOADING SCREEN
// =====================================

function showBrawlLoading(title, text) {
    document.getElementById("brawl-loading-title").textContent = title;
    document.getElementById("brawl-loading-text").textContent = text;
    showBrawlStep("loading");
}

function cancelSearch() {
    searching = false;
    showBrawlStep("mode");
}

// =====================================
// STEP 4 — BATTLE
// =====================================

function beginBattle(enemyLabel) {
    yourHP = 100;
    enemyHP = 100;

    document.getElementById("battle-your-name").textContent = selectedTriop.name;
    document.getElementById("battle-enemy-name").textContent = enemyLabel;

    document.getElementById("battle-your-img").src = selectedTriop.image;
    document.getElementById("battle-enemy-img").src = enemyTriop.image;

    updateHPBars();

    const actions = document.getElementById("battle-actions");
    actions.innerHTML = "";

    (selectedTriop.powers || []).forEach(p => {
        const btn = document.createElement("button");
        btn.className = "btn";
        btn.textContent = p.name;
        btn.onclick = () => usePower(p);
        actions.appendChild(btn);
    });

    document.getElementById("battle-log").textContent = "";

    showBrawlStep("battle");
}

function updateHPBars() {
    document.getElementById("battle-your-hp").style.width = yourHP + "%";
    document.getElementById("battle-enemy-hp").style.width = enemyHP + "%";
}

function logBattle(text) {
    document.getElementById("battle-log").textContent = text;
}

// =====================================
// PLAYER TURN
// =====================================

function usePower(power) {
    if (enemyHP <= 0 || yourHP <= 0) return;

    let dmg = power.dmg || 0;

    // Healing
    if (dmg < 0) {
        yourHP = Math.min(100, yourHP - dmg);
        updateHPBars();
        logBattle(`You used ${power.name} and healed!`);

        sendMoveToServer(power);
        setTimeout(enemyTurn, 800);
        return;
    }

    // Damage
    enemyHP = Math.max(0, enemyHP - dmg);
    updateHPBars();
    logBattle(`You used ${power.name}!`);

    sendMoveToServer(power);

    if (enemyHP <= 0) {
        logBattle("You win!");
        return;
    }

    setTimeout(enemyTurn, 800);
}

// =====================================
// SEND MOVE TO SERVER
// =====================================

function sendMoveToServer(move) {
    if (!socket || socket.readyState !== WebSocket.OPEN) return;

    socket.send(JSON.stringify({
        type: "move",
        move: move
    }));
}

// =====================================
// ENEMY TURN (BOT OR REAL PLAYER)
// =====================================

function enemyUseMove(move) {
    let dmg = move.dmg || 0;

    if (dmg < 0) {
        enemyHP = Math.min(100, enemyHP - dmg);
        updateHPBars();
        logBattle(`Enemy used ${move.name} and healed!`);
        return;
    }

    yourHP = Math.max(0, yourHP - dmg);
    updateHPBars();
    logBattle(`Enemy used ${move.name}!`);

    if (yourHP <= 0) {
        logBattle("You lost!");
    }
}

function enemyTurn() {
    if (enemyTriop.isRealPlayer) return; // real players send moves

    const pList = enemyTriop.powers || [];
    const p = pList[Math.floor(Math.random() * pList.length)];

    enemyUseMove(p);
}

// =====================================
// END BATTLE
// =====================================

function endBattle() {
    showBrawlStep("mode");
}
// =====================================
// TRI0P BRAWL — MULTIPLAYER SERVER
// =====================================

const WebSocket = require("ws");
const PORT = process.env.PORT || 3000;

const wss = new WebSocket.Server({ port: PORT });

console.log("Triop Brawl Server running on port", PORT);

// Waiting player queue
let waitingPlayer = null;

// Active matches
let matches = new Map();

// Send JSON helper
function send(ws, type, data = {}) {
    ws.send(JSON.stringify({ type, ...data }));
}

// =====================================
// ON PLAYER CONNECT
// =====================================

wss.on("connection", ws => {
    console.log("Player connected");

    ws.isAlive = true;
    ws.on("pong", () => ws.isAlive = true);

    ws.on("message", msg => {
        let data;
        try {
            data = JSON.parse(msg);
        } catch {
            return;
        }

        switch (data.type) {

            case "queue":
                ws.triop = data.triop;
                handleQueue(ws);
                break;

            case "move":
                handleMove(ws, data.move);
                break;
        }
    });

    ws.on("close", () => {
        console.log("Player disconnected");
        handleDisconnect(ws);
    });
});

// =====================================
// MATCHMAKING
// =====================================

function handleQueue(ws) {
    if (!waitingPlayer) {
        waitingPlayer = ws;
        send(ws, "searching");
        return;
    }

    const p1 = waitingPlayer;
    const p2 = ws;
    waitingPlayer = null;

    const matchId = Date.now().toString();
    matches.set(matchId, { p1, p2 });

    p1.matchId = matchId;
    p2.matchId = matchId;

    p1.enemy = p2;
    p2.enemy = p1;

    send(p1, "match_start", { enemyTriop: p2.triop });
    send(p2, "match_start", { enemyTriop: p1.triop });

    console.log("Match started:", matchId);
}

// =====================================
// HANDLE MOVES
// =====================================

function handleMove(ws, move) {
    if (!ws.enemy) return;
    send(ws.enemy, "enemy_move", { move });
}

// =====================================
// HANDLE DISCONNECT
// =====================================

function handleDisconnect(ws) {
    if (waitingPlayer === ws) {
        waitingPlayer = null;
        return;
    }

    if (ws.enemy) {
        send(ws.enemy, "opponent_left");
        ws.enemy.enemy = null;
    }
}

// =====================================
// HEARTBEAT (KEEP CONNECTIONS ALIVE)
// =====================================

setInterval(() => {
    wss.clients.forEach(ws => {
        if (!ws.isAlive) return ws.terminate();
        ws.isAlive = false;
        ws.ping();
    });
}, 30000);
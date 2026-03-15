// =====================================
// TRI0P ARCHIVE — MASTER TRIOP LIST
// =====================================

const TRIOPS = [

    {
        id: "chromacore",
        name: "Chromacore",
        type: "Arcane",
        rarity: "Epic",
        speed: 7,
        power: 6,
        image: "images/rainbow.png",
        description: "A radiant triop that bends light into impossible colors.",
        powers: [
            { name: "Prism Beam", dmg: 18 },
            { name: "Light Warp", dmg: 0, dodge: true },
            { name: "Radiant Burst", dmg: 25 }
        ]
    },

    {
        id: "hatchling",
        name: "Hatchling",
        type: "Basic",
        rarity: "Common",
        speed: 4,
        power: 3,
        image: "images/starter.png",
        description: "A small, friendly triop. The first stage of many evolutions.",
        powers: [
            { name: "Peck", dmg: 8 },
            { name: "Shell Guard", dmg: 0, shield: 10 },
            { name: "Quick Hop", dmg: 5, speed: 5 }
        ]
    },

    {
        id: "gloomshade",
        name: "Gloomshade",
        type: "Shadow",
        rarity: "Legendary",
        speed: 6,
        power: 9,
        image: "images/shadow.png",
        description: "A silent warden of darkness.",
        powers: [
            { name: "Void Slash", dmg: 28 },
            { name: "Shadow Cloak", dmg: 0, invincible: true },
            { name: "Fear Pulse", dmg: 0, stun: true }
        ]
    },

    {
        id: "pyroforge",
        name: "Pyroforge",
        type: "Fire",
        rarity: "Rare",
        speed: 6,
       power: 8,
        image: "images/magma.png",
        description: "A volcanic triop whose molten crown erupts when threatened.",
        powers: [
            { name: "Flame Shot", dmg: 16 },
            { name: "Lava Burst", dmg: 30 },
            { name: "Heat Shield", dmg: 0, shield: 15 }
        ]
    },

    {
        id: "minipod",
        name: "Minipod",
        type: "Tiny",
        rarity: "Common",
        speed: 3,
        power: 2,
        image: "images/small.png",
        description: "A miniature triop with a determined spirit.",
        powers: [
            { name: "Nibble", dmg: 6 },
            { name: "Hide", dmg: 0, dodge: true },
            { name: "Bounce", dmg: 10, stun: true }
        ]
    },

    {
        id: "auricore",
        name: "Auricore",
        type: "Mythic",
        rarity: "Legendary",
        speed: 5,
        power: 10,
        image: "images/golden.png",
        description: "A mythical triop containing infinite golden energy.",
        powers: [
            { name: "Solar Beam", dmg: 32 },
            { name: "Golden Shield", dmg: 0, shield: 20 },
            { name: "Radiant Heal", dmg: -20 }
        ]
    },

    {
        id: "cosmavolt",
        name: "Cosmavolt",
        type: "Cosmic",
        rarity: "Epic",
        speed: 8,
        power: 7,
        image: "images/cosmic_evo.png",
        description: "A cosmic evolution charged with stellar energy.",
        powers: [
            { name: "Star Bolt", dmg: 18 },
            { name: "Gravity Crush", dmg: 0, stun: true },
            { name: "Cosmic Shift", dmg: 0, swap: true }
        ]
    },

    {
        id: "corruptshade",
        name: "Corruptshade",
        type: "Corrupted",
        rarity: "Epic",
        speed: 7,
        power: 9,
        image: "images/corrupted.png",
        description: "A triop twisted by unstable energy.",
        powers: [
            { name: "Corrupt Bite", dmg: 20, poison: true },
            { name: "Dark Pulse", dmg: 22 },
            { name: "Glitch Step", dmg: 0, random: true }
        ]
    },

    {
        id: "dewshroom",
        name: "Dewshroom",
        type: "Nature",
        rarity: "Common",
        speed: 3,
        power: 4,
        image: "images/blue.png",
        description: "A gentle mushroom‑like triop.",
        powers: [
            { name: "Spore Puff", dmg: 10, poison: true },
            { name: "Heal Dew", dmg: -15 },
            { name: "Vine Whip", dmg: 14 }
        ]
    },

    {
        id: "frostcap",
        name: "Frostcap",
        type: "Ice",
        rarity: "Uncommon",
        speed: 4,
        power: 6,
        image: "images/blue_evo.png",
        description: "An evolved mushroom triop adapted to frozen climates.",
        powers: [
            { name: "Ice Shard", dmg: 16 },
            { name: "Freeze", dmg: 0, stun: true },
            { name: "Frost Armor", dmg: 0, shield: 12 }
        ]
    },

    {
        id: "cosmora",
        name: "Cosmora",
        type: "Cosmic",
        rarity: "Rare",
        speed: 6,
        power: 7,
        image: "images/cosmic.png",
        description: "A celestial triop glowing with stardust.",
        powers: [
            { name: "Star Lance", dmg: 20 },
            { name: "Nebula Mist", dmg: 0, dodge: true },
            { name: "Stardust Heal", dmg: -10 }
        ]
    },

    {
        id: "infernode",
        name: "Infernode",
        type: "Fire",
        rarity: "Epic",
        speed: 7,
        power: 9,
        image: "images/magma_evo.png",
        description: "A volcanic evolution with a molten core.",
        powers: [
            { name: "Inferno Blast", dmg: 30 },
            { name: "Fire Spin", dmg: 18 },
            { name: "Molten Guard", dmg: 0, shield: 18 }
        ]
    },

    {
        id: "aurion",
        name: "Aurion",
        type: "Mythic",
        rarity: "Legendary",
        speed: 6,
        power: 11,
        image: "images/golden_evo.png",
        description: "The final golden evolution, unmatched in energy output.",
        powers: [
            { name: "Divine Beam", dmg: 35 },
            { name: "Holy Shield", dmg: 0, shield: 25 },
            { name: "Ascend", dmg: -25 }
        ]
    }

];

// =====================================
// RANDOM TIPS FOR LOADING SCREEN
// =====================================

const TIPS = [
    "Tip: Legendary triops have glowing borders!",
    "Tip: Tap a triop to see its stats.",
    "Tip: Evolutions are stronger than base forms.",
    "Tip: Mythic triops are the rarest of all.",
    "Tip: Try the Random Triop button!",
    "Tip: Some triops belong to the same family.",
    "Tip: Fire triops have high power stats.",
    "Tip: Nature triops are peaceful but useful.",
    "Tip: Shadow triops are extremely rare.",
    "Tip: Cosmic triops come from the stars."
];

// =====================================
// GLOBAL LOADING SCREEN
// =====================================

window.addEventListener("load", () => {
    const loader = document.getElementById("loading-screen");
    const tip = document.getElementById("loading-tip");

    tip.textContent = TIPS[Math.floor(Math.random() * TIPS.length)];

    loader.classList.add("hidden");

    setTimeout(() => {
        loader.style.display = "none";
    }, 600);
});

// =====================================
// GALLERY + DETAILS
// =====================================

function $(id) {
    return document.getElementById(id);
}

function renderTriopGrid() {
    const grid = $("triop-grid");
    grid.innerHTML = "";

    TRIOPS.forEach(t => {
        const card = document.createElement("div");
        card.className = "triop-card";
        if (t.rarity === "Legendary" || t.rarity === "Epic") card.classList.add("rare");

        card.innerHTML = `
            <img src="${t.image}">
            <div class="triop-card-name">${t.name}</div>
            <div class="triop-card-type">${t.type} • ${t.rarity}</div>
        `;

        card.onclick = () => showTriopDetails(t.id);
        grid.appendChild(card);
    });
}

function showTriopDetails(id) {
    const t = TRIOPS.find(x => x.id === id);

    $("details-image").src = t.image;
    $("details-name").textContent = t.name;
    $("details-type").textContent = `${t.type} • ${t.rarity}`;
    $("details-description").textContent = t.description;
    $("stat-speed").textContent = t.speed;
    $("stat-power").textContent = t.power;
    $("stat-rarity").textContent = t.rarity;

    $("details-card").classList.remove("hidden");
    $("details").scrollIntoView({ behavior: "smooth" });
}

function clearSelectedTriop() {
    $("details-card").classList.add("hidden");
}

function showRandomTriop() {
    const t = TRIOPS[Math.floor(Math.random() * TRIOPS.length)];
    showTriopDetails(t.id);
}

document.addEventListener("DOMContentLoaded", renderTriopGrid);
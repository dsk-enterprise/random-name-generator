/* ============================================
   RANDOM NAME GENERATOR — Full Application Logic
   ============================================ */

// ============================================
// NAME DATABASE
// ============================================
const NAME_DATABASE = {
    fantasy: {
        male: [
            'Aragorn', 'Legolas', 'Gandalf', 'Frodo', 'Samwise',
            'Merlin', 'Arthur', 'Lancelot', 'Galahad', 'Percival',
            'Thorin', 'Balin', 'Dwalin', 'Fili', 'Kili',
            'Eragon', 'Murtagh', 'Roran', 'Brom', 'Oromis',
            'Geralt', 'Vesemir', 'Eskel', 'Lambert', 'Coen',
            'Drizzt', 'Wulfgar', 'Bruenor', 'Regis', 'Catti-brie',
            'Rand', 'Perrin', 'Mat', 'Lan', 'Thom',
            'Kvothe', 'Bast', 'Simmon', 'Wilem', 'Elodin'
        ],
        female: [
            'Arwen', 'Galadriel', 'Eowyn', 'Luthien', 'Tauriel',
            'Guinevere', 'Morgana', 'Viviane', 'Nimue', 'Isolde',
            'Arya', 'Sansa', 'Daenerys', 'Cersei', 'Brienne',
            'Nasuada', 'Katniss', 'Hermione', 'Luna',
            'Cirilla', 'Yennefer', 'Triss', 'Shani', 'Essi',
            'Wynne', 'Morrigan', 'Leliana', 'Isabela', 'Merrill',
            'Egwene', 'Nynaeve', 'Moiraine', 'Elayne', 'Aviendha',
            'Denna', 'Fela', 'Mola', 'Devi', 'Hespe'
        ],
        unisex: [
            'Avery', 'Rowan', 'Sage', 'Ember', 'Phoenix',
            'Raven', 'Ash', 'Storm', 'Skye', 'River',
            'Wren', 'Finch', 'Hawk', 'Falcon', 'Orion',
            'Nova', 'Cosmo', 'Indigo', 'Jade', 'Onyx',
            'Zion', 'Shiloh', 'Darcy', 'Lennox', 'Tatum'
        ]
    },
    'sci-fi': {
        male: [
            'Zephyr', 'Orion', 'Atlas', 'Nova', 'Cosmo',
            'Jax', 'Rex', 'Kane', 'Damon', 'Zane',
            'Cyrus', 'Darius', 'Marius', 'Titus', 'Cassius',
            'Lex', 'Fox', 'Wolf', 'Hawk', 'Jett',
            'Ryker', 'Zander', 'Xander', 'Axel', 'Kai',
            'Neo', 'Morpheus', 'Trinity', 'Cypher', 'Tank'
        ],
        female: [
            'Lyra', 'Astra', 'Vega', 'Sirius', 'Andromeda',
            'Nova', 'Luna', 'Stella', 'Galaxia',
            'Raven', 'Phoenix', 'Siren', 'Valkyrie', 'Nyx',
            'Echo', 'Pixel', 'Sage', 'Iris', 'Nebula',
            'Juno', 'Minerva', 'Athena', 'Aurora', 'Celeste',
            'Kira', 'Zara', 'Zoe', 'Maya', 'Anya'
        ],
        unisex: [
            'Jax', 'Rex', 'Zion', 'Nova', 'Cosmo',
            'Pixel', 'Echo', 'Neon', 'Photon', 'Quark',
            'Stellar', 'Orbit', 'Solar', 'Lunar', 'Nebula',
            'Helix', 'Apex', 'Zen', 'Void', 'Flux',
            'Blaze', 'Glitch', 'Vex', 'Spark'
        ]
    },
    historical: {
        male: [
            'Alexander', 'Caesar', 'Augustus', 'Constantine', 'Leonidas',
            'Hannibal', 'Scipio', 'Marcus', 'Julius', 'Brutus',
            'Leonardo', 'Michelangelo', 'Raphael', 'Donatello', 'Galileo',
            'William', 'Henry', 'Richard', 'Edward', 'George',
            'Winston', 'Franklin', 'Theodore', 'Abraham', 'Thomas',
            'Napoleon', 'Louis', 'Charles', 'Phillip',
            'Genghis', 'Attila', 'Vladimir', 'Ivan', 'Peter',
            'Oscar', 'Alfred', 'Erik', 'Leif', 'Ragnar'
        ],
        female: [
            'Cleopatra', 'Nefertiti', 'Hatshepsut', 'Boudica',
            'Elizabeth', 'Victoria', 'Catherine', 'Maria', 'Anne',
            'Joan', 'Eleanor', 'Isabella', 'Catherine', 'Margaret',
            'Florence', 'Marie', 'Ada', 'Amelia', 'Rosa',
            'Susan', 'Harriet', 'Sojourner', 'Sappho', 'Hypatia',
            'Matilda', 'Empress', 'Theodora', 'Irene', 'Athena',
            'Olympias', 'Zenobia', 'Artemisia', 'Tomyris', 'Gorgo'
        ],
        unisex: [
            'Alex', 'Sam', 'Taylor', 'Jordan', 'Riley',
            'Avery', 'Quinn', 'Emerson', 'Sage', 'River',
            'Sutton', 'Rory', 'Greer', 'Lennox', 'Parker',
            'Blake', 'Cameron', 'Drew', 'Harper', 'Sawyer'
        ]
    },
    modern: {
        male: [
            'Noah', 'Liam', 'Mason', 'Ethan', 'Logan',
            'Oliver', 'Aiden', 'Elijah', 'James', 'Benjamin',
            'Lucas', 'Alexander', 'Michael',
            'Daniel', 'Matthew', 'Joshua', 'David', 'Joseph',
            'Jackson', 'Carter', 'Grayson', 'Wyatt', 'Leo',
            'Jack', 'Luke', 'Henry', 'Owen', 'Theodore',
            'Samuel', 'John', 'William', 'Thomas', 'Charles'
        ],
        female: [
            'Emma', 'Olivia', 'Ava', 'Sophia', 'Isabella',
            'Mia', 'Charlotte', 'Amelia', 'Harper', 'Evelyn',
            'Abigail', 'Emily', 'Elizabeth', 'Mila', 'Ella',
            'Avery', 'Sofia', 'Camila', 'Aria', 'Scarlett',
            'Victoria', 'Madison', 'Luna', 'Grace', 'Chloe',
            'Penelope', 'Layla', 'Riley', 'Zoey', 'Nora',
            'Lily', 'Eleanor', 'Hannah', 'Lillian', 'Addison'
        ],
        unisex: [
            'Taylor', 'Jordan', 'Alex', 'Riley', 'Avery',
            'Logan', 'Quinn', 'Emerson', 'Rowan', 'Sage',
            'Charlie', 'Harper', 'Parker', 'Cameron', 'Reese',
            'Drew', 'Blake', 'Sawyer', 'Ellis', 'River',
            'Sutton', 'Lennox', 'Rory', 'Greer', 'Tatum'
        ]
    },
    nature: {
        male: [
            'Forest', 'River', 'Stone', 'Wolf', 'Hawk',
            'Clay', 'Sky', 'Lake', 'Reed', 'Ash',
            'Oakley', 'Cedar', 'Pine', 'Birch', 'Maple',
            'Fox', 'Bear', 'Otter', 'Falcon', 'Eagle',
            'Storm', 'Rain', 'Cloud', 'Mist', 'Shadow',
            'Thorn', 'Briar', 'Heath', 'Glen', 'Dale'
        ],
        female: [
            'Willow', 'Rose', 'Lily', 'Daisy', 'Iris',
            'Flora', 'Pearl', 'Ruby', 'Crystal', 'Meadow',
            'Wren', 'Sparrow', 'Robin', 'Dove', 'Lark',
            'Jade', 'Sage', 'Holly', 'Fern', 'Ivy',
            'Skye', 'Summer', 'Autumn', 'Winter', 'Spring',
            'Coral', 'Opal', 'Aurora', 'Luna', 'Stella'
        ],
        unisex: [
            'River', 'Sky', 'Stone', 'Forest', 'Reed',
            'Ash', 'Oakley', 'Cedar', 'Wolf', 'Hawk',
            'Storm', 'Rain', 'Cloud', 'Mist', 'Shadow',
            'Wren', 'Sage', 'Jade', 'Rowan', 'Ember',
            'Ridge', 'Glen', 'Dale', 'Heath', 'Briar'
        ]
    },
    cyber: {
        male: [
            'Blade', 'Vex', 'Zero', 'Cipher', 'Nyx',
            'Razor', 'Vector', 'Jax', 'Dax', 'Cade',
            'Onyx', 'Zen', 'Rex', 'Kane', 'Talon',
            'Steel', 'Zane', 'Lynx', 'Fox', 'Wolf',
            'Byte', 'Glitch', 'Neo', 'Void', 'Axel'
        ],
        female: [
            'Siren', 'Raven', 'Nova', 'Viper', 'Echo',
            'Pixel', 'Cyra', 'Rogue', 'Valkyrie', 'Phoenix',
            'Lyra', 'Nyx', 'Jinx', 'Zara', 'Kira',
            'Cinder', 'Blaze', 'Fury', 'Ember', 'Astra',
            'Glitch', 'Cyber', 'Neon', 'Void', 'Vertex'
        ],
        unisex: [
            'Byte', 'Glitch', 'Vex', 'Zion', 'Neon',
            'Photon', 'Quark', 'Helix', 'Apex', 'Zen',
            'Void', 'Flux', 'Blaze', 'Spark', 'Cipher',
            'Pixel', 'Echo', 'Neo', 'Rex'
        ]
    }
};

// Combine all names for "all" category
const ALL_NAMES = {
    male: [],
    female: [],
    unisex: []
};

// Flatten all names into ALL_NAMES
Object.values(NAME_DATABASE).forEach(category => {
    if (category.male) ALL_NAMES.male.push(...category.male);
    if (category.female) ALL_NAMES.female.push(...category.female);
    if (category.unisex) ALL_NAMES.unisex.push(...category.unisex);
});

// Remove duplicates from ALL_NAMES
ALL_NAMES.male = [...new Set(ALL_NAMES.male)];
ALL_NAMES.female = [...new Set(ALL_NAMES.female)];
ALL_NAMES.unisex = [...new Set(ALL_NAMES.unisex)];

// ============================================
// STATE
// ============================================
let state = {
    generationCount: 0,
    currentNames: []
};

// ============================================
// DOM REFERENCES
// ============================================
const DOM = {
    generatedName: document.getElementById('generatedName'),
    copyBtn: document.getElementById('copyBtn'),
    category: document.getElementById('category'),
    gender: document.getElementById('gender'),
    count: document.getElementById('count'),
    generateBtn: document.getElementById('generateBtn'),
    resetBtn: document.getElementById('resetBtn'),
    results: document.getElementById('results'),
    nameCount: document.getElementById('nameCount'),
    generationCount: document.getElementById('generationCount')
};

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    updateNameCount();
    updateGenerationCount();
    // Show empty state on load
    showEmptyState();
    bindEvents();
});

// ============================================
// NAME GENERATION
// ============================================
function getNamesFromDatabase(category, gender) {
    let pool = [];

    if (category === 'all') {
        pool = ALL_NAMES;
    } else {
        pool = NAME_DATABASE[category] || NAME_DATABASE.fantasy;
    }

    if (gender === 'all') {
        // Combine all genders
        const all = [...pool.male, ...pool.female, ...pool.unisex];
        return [...new Set(all)];
    }

    return pool[gender] || pool.male || [];
}

function getRandomNames(count, category, gender) {
    const pool = getNamesFromDatabase(category, gender);

    if (pool.length === 0) {
        return ['No names found'];
    }

    // Shuffle and pick
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const selected = shuffled.slice(0, count);

    // If we need more than available, repeat
    if (selected.length < count) {
        while (selected.length < count) {
            const extra = shuffled.slice(0, Math.min(count - selected.length, shuffled.length));
            selected.push(...extra);
        }
    }

    return selected;
}

function generateNames() {
    const category = DOM.category.value;
    const gender = DOM.gender.value;
    const count = parseInt(DOM.count.value) || 5;

    // Get names
    const names = getRandomNames(count, category, gender);

    // Update state
    state.currentNames = names;
    state.generationCount += 1;

    // Update main display with first name
    if (names.length > 0 && names[0] !== 'No names found') {
        DOM.generatedName.textContent = names[0];
        DOM.generatedName.classList.remove('pop');
        // Trigger reflow for animation
        void DOM.generatedName.offsetWidth;
        DOM.generatedName.classList.add('pop');
    } else {
        DOM.generatedName.textContent = 'No names found';
    }

    // Update results list
    renderResults(names);

    // Update counters
    updateGenerationCount();
    updateNameCount();

    // Button feedback
    DOM.generateBtn.classList.add('loading');
    setTimeout(() => {
        DOM.generateBtn.classList.remove('loading');
    }, 300);
}

// ============================================
// RESET FUNCTION — CLEAR EVERYTHING VISIBLY
// ============================================
function resetApp() {
    // Reset filters to defaults
    DOM.category.value = 'all';
    DOM.gender.value = 'all';
    DOM.count.value = '5';

    // Reset state
    state.generationCount = 0;
    state.currentNames = [];

    // Clear the main name display to default placeholder
    DOM.generatedName.textContent = 'Your Name Here';
    DOM.generatedName.classList.remove('pop');

    // Clear results with empty state
    showEmptyState();

    // Update counters
    updateNameCount();
    updateGenerationCount();

    // Show toast notification
    showToast('🔄 Reset complete! Ready to generate new names.');

    // Button feedback
    DOM.resetBtn.classList.add('loading');
    setTimeout(() => {
        DOM.resetBtn.classList.remove('loading');
    }, 300);
}

// ============================================
// SHOW EMPTY STATE
// ============================================
function showEmptyState() {
    DOM.results.innerHTML = `
        <div class="results-empty">
            <i class="fas fa-shuffle"></i>
            <p>Select your filters and click <strong>Generate Names</strong>!</p>
        </div>
    `;
}

// ============================================
// RENDER RESULTS
// ============================================
function renderResults(names) {
    if (!names || names.length === 0 || names[0] === 'No names found') {
        DOM.results.innerHTML = `
            <div class="results-empty">
                <i class="fas fa-search"></i>
                <p>No names found for these filters. Try different options!</p>
            </div>
        `;
        return;
    }

    const category = DOM.category.value;

    let html = `<div class="name-list">`;

    names.forEach((name, index) => {
        // Determine badge text
        let badgeText = category === 'all' ? '✨' : category.charAt(0).toUpperCase() + category.slice(1);
        let badgeClass = category === 'all' ? '' : category;

        html += `
            <div class="name-item" style="animation-delay: ${index * 0.04}s">
                <span class="name-text">${escapeHtml(name)}</span>
                <div style="display:flex;align-items:center;gap:8px;">
                    <span class="name-badge ${badgeClass}">${badgeText}</span>
                    <button class="name-copy" data-name="${escapeHtml(name)}" title="Copy name">
                        <i class="far fa-copy"></i>
                    </button>
                </div>
            </div>
        `;
    });

    html += `</div>`;
    DOM.results.innerHTML = html;

    // Attach copy events to individual name copy buttons
    DOM.results.querySelectorAll('.name-copy').forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.dataset.name;
            copyToClipboard(name);
            showToast(`✅ Copied "${name}" to clipboard!`);
        });
    });
}

// ============================================
// COPY TO CLIPBOARD
// ============================================
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
    } catch (e) {
        console.warn('Copy failed:', e);
    }
    document.body.removeChild(textarea);
}

// ============================================
// TOAST NOTIFICATION
// ============================================
function showToast(message) {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `${escapeHtml(message)}`;
    document.body.appendChild(toast);

    // Trigger show
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    // Auto hide after 3s
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ============================================
// COPY MAIN NAME
// ============================================
function copyMainName() {
    const name = DOM.generatedName.textContent;
    if (name === 'Your Name Here' || name === 'No names found') {
        showToast('⚠️ Generate a name first!');
        return;
    }
    copyToClipboard(name);
    showToast(`✅ Copied "${name}" to clipboard!`);

    // Visual feedback on copy button
    DOM.copyBtn.classList.add('copied');
    DOM.copyBtn.innerHTML = '<i class="fas fa-check"></i>';
    setTimeout(() => {
        DOM.copyBtn.classList.remove('copied');
        DOM.copyBtn.innerHTML = '<i class="far fa-copy"></i>';
    }, 2000);
}

// ============================================
// UPDATE COUNTERS
// ============================================
function updateNameCount() {
    const category = DOM.category.value;
    const gender = DOM.gender.value;
    const pool = getNamesFromDatabase(category, gender);
    DOM.nameCount.textContent = pool.length.toLocaleString();
}

function updateGenerationCount() {
    DOM.generationCount.textContent = state.generationCount;
}

// ============================================
// ESCAPE HTML
// ============================================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// BIND EVENTS
// ============================================
function bindEvents() {
    // Generate button
    DOM.generateBtn.addEventListener('click', generateNames);

    // Reset button
    DOM.resetBtn.addEventListener('click', resetApp);

    // Copy main name
    DOM.copyBtn.addEventListener('click', copyMainName);

    // Category change → update name count
    DOM.category.addEventListener('change', updateNameCount);
    DOM.gender.addEventListener('change', updateNameCount);

    // Spacebar shortcut
    document.addEventListener('keydown', (e) => {
        // Don't trigger if typing in a select
        if (e.target.tagName === 'SELECT') {
            return;
        }

        if (e.code === 'Space') {
            e.preventDefault();
            generateNames();
        }
    });

    // Click on generated name also generates
    DOM.generatedName.addEventListener('click', generateNames);
    DOM.generatedName.style.cursor = 'pointer';
    DOM.generatedName.title = 'Click to generate new names';
}
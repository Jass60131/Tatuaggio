// La frase per il tatuaggio
const TATTOO_PHRASE = "Ubi tu, ibi ego.";

// Lista di 30 NUOVI font calligrafici/scrittura a mano (totale 30)
const CURSIVE_FONTS = [
    // Nuovi Corsivi Eleganti / Formali
    { name: "Style Script", style: "'Style Script', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Style+Script&display=swap" },
    { name: "Beau Rivage", style: "'Beau Rivage', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Beau+Rivage&display=swap" },
    { name: "Eugenia", style: "'Eugenia', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Eugenia&display=swap" },
    { name: "Mervale Script", style: "'Mervale Script', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Mervale+Script&display=swap" },
    { name: "Fleur De Leah", style: "'Fleur De Leah', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Fleur+De+Leah&display=swap" },
    { name: "Mrs Saint Delafield", style: "'Mrs Saint Delafield', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap" },
    
    // Nuovi Stili Penna / Scrittura a Mano Naturale
    { name: "Kristi", style: "'Kristi', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Kristi&display=swap" },
    { name: "Cedarville Cursive", style: "'Cedarville Cursive', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Cedarville+Cursive&display=swap" },
    { name: "Dawning of a New Day", style: "'Dawning of a New Day', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Dawning+of+a+New+Day&display=swap" },
    { name: "Covered By Your Grace", style: "'Covered By Your Grace', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Covered+By+Your+Grace&display=swap" },
    { name: "Handlee", style: "'Handlee', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Handlee&display=swap" },
    { name: "Neucha", style: "'Neucha', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Neucha&display=swap" },
    { name: "Redacted Script", style: "'Redacted Script', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Redacted+Script&display=swap" }, // MOLTO UNICO
    
    // Nuovi Stili Pennello / Bold
    { name: "Meow Script", style: "'Meow Script', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Meow+Script&display=swap" }, // Più moderno e spesso
    { name: "Leckerli One", style: "'Leckerli One', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Leckerli+One&display=swap" },
    { name: "Kolker Brush", style: "'Kolker Brush', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Kolker+Brush&display=swap" },
    { name: "Water Brush", style: "'Water Brush', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Water+Brush&display=swap" },
    { name: "Caramel", style: "'Caramel', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Caramel&display=swap" },
    
    // Nuovi Stili Giocosi / Unici
    { name: "Love Light", style: "'Love Light', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Love+Light&display=swap" },
    { name: "Euphoria Script", style: "'Euphoria Script', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Euphoria+Script&display=swap" },
    { name: "League Script", style: "'League Script', cursive", importUrl: "https://fonts.googleapis.com/css2?family=League+Script&display=swap" },
    { name: "Send Flowers", style: "'Send Flowers', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Send+Flowers&display=swap" },
    { name: "Island Moments", style: "'Island Moments', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Island+Moments&display=swap" },
    { name: "Cherish", style: "'Cherish', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Cherish&display=swap" },
    { name: "Bonheur Royale", style: "'Bonheur Royale', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Bonheur+Royale&display=swap" },
    { name: "Mr Bedfort", style: "'Mr Bedfort', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Mr+Bedfort&display=swap" },
    { name: "Devonshire", style: "'Devonshire', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Devonshire&display=swap" },
    { name: "Grey Qo", style: "'Grey Qo', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Grey+Qo&display=swap" },
    { name: "Licorice", style: "'Licorice', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Licorice&display=swap" },
    { name: "Oooh Baby", style: "'Oooh Baby', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Oooh+Baby&display=swap" },
];

let currentFontIndex = 0;
// Array temporaneo per salvare i font che piacciono
let likedFonts = [];

const appContainer = document.getElementById('app-container');
const resultSection = document.getElementById('result-section');
const likedFontsContainer = document.getElementById('liked-fonts-container');
const restartButton = document.getElementById('restart-button');

// Carica tutti i link CSS dei font da Google Fonts
function loadFontImports() {
    CURSIVE_FONTS.forEach(font => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = font.importUrl;
        document.head.appendChild(link);
    });
}

// Visualizza il font corrente
function renderCurrentFont() {
    if (currentFontIndex >= CURSIVE_FONTS.length) {
        showResults();
        return;
    }

    const currentFont = CURSIVE_FONTS[currentFontIndex];

    appContainer.innerHTML = `
        <div class="font-card">
            <p class="tattoo-text" style="font-family: ${currentFont.style};">${TATTOO_PHRASE}</p>
            
            <p class="current-font-name">Font corrente: **${currentFont.name}**</p>

            <p class="font-info">Opzione ${currentFontIndex + 1} di ${CURSIVE_FONTS.length}</p>
            <div class="button-group">
                <button id="like-button" class="action-button">Mi Piace 👍</button>
                <button id="dislike-button" class="action-button">Non Mi Piace 👎</button>
            </div>
        </div>
    `;

    // Aggiunge i listener per i bottoni
    document.getElementById('like-button').addEventListener('click', () => handleVote('like'));
    document.getElementById('dislike-button').addEventListener('click', () => handleVote('dislike'));
}

// Gestisce il voto dell'utente
function handleVote(vote) {
    const currentFont = CURSIVE_FONTS[currentFontIndex];

    if (vote === 'like') {
        likedFonts.push(currentFont);
    }

    currentFontIndex++;
    renderCurrentFont();
}

// Mostra i risultati finali
function showResults() {
    appContainer.classList.add('hidden');
    resultSection.classList.remove('hidden');
    likedFontsContainer.innerHTML = ''; // Pulisce i vecchi risultati

    if (likedFonts.length === 0) {
        likedFontsContainer.innerHTML = '<p>Non hai messo "Mi Piace" a nessun font. Prova a ricominciare!</p>';
    } else {
        likedFonts.forEach((font, index) => {
            const fontDisplay = document.createElement('div');
            fontDisplay.className = 'liked-font-display';
            fontDisplay.innerHTML = `
                <h4>Opzione #${index + 1}: ${font.name}</h4>
                <p class="tattoo-text" style="font-family: ${font.style};">${TATTOO_PHRASE}</p>
                <p class="liked-font-info">Nome font: **${font.name}**</p>
            `;
            likedFontsContainer.appendChild(fontDisplay);
        });
    }
}

// Funzione di riavvio
function restartSelection() {
    currentFontIndex = 0;
    likedFonts = [];
    appContainer.classList.remove('hidden');
    resultSection.classList.add('hidden');
    renderCurrentFont();
}

// Funzione di inizializzazione
function init() {
    loadFontImports();
    renderCurrentFont();
    restartButton.addEventListener('click', restartSelection);
}

// Avvia l'applicazione
init();

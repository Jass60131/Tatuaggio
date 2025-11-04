// La frase per il tatuaggio
const TATTOO_PHRASE = "Ubi tu, ibi ego.";

// Lista ESTESA di font corsivi/scrittura a mano da Google Fonts (TOTALE: Oltre 35)
const CURSIVE_FONTS = [
    // Corsivi Eleganti e Classici
    { name: "Dancing Script", style: "'Dancing Script', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&display=swap" },
    { name: "Great Vibes", style: "'Great Vibes', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" },
    { name: "Sacramento", style: "'Sacramento', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Sacramento&display=swap" },
    { name: "Parisienne", style: "'Parisienne', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Parisienne&display=swap" },
    { name: "Pinyon Script", style: "'Pinyon Script', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap" },
    { name: "Allura", style: "'Allura', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Allura&display=swap" },
    { name: "Alex Brush", style: "'Alex Brush', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Alex+Brush&display=swap" },
    { name: "Italianno", style: "'Italianno', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Italianno&display=swap" },
    { name: "Tangerine", style: "'Tangerine', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Tangerine:wght@400;700&display=swap" },
    { name: "Qwigley", style: "'Qwigley', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Qwigley&display=swap" },
    { name: "Herr Von Muellerhoff", style: "'Herr Von Muellerhoff', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Herr+Von+Muellerhoff&display=swap" },
    
    // Stili più "Fatti a Mano" / Casual
    { name: "Cookie", style: "'Cookie', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Cookie&display=swap" },
    { name: "Bad Script", style: "'Bad Script', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Bad+Script&display=swap" },
    { name: "Homemade Apple", style: "'Homemade Apple', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Homemade+Apple&display=swap" },
    { name: "Caveat", style: "'Caveat', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&display=swap" },
    { name: "Zeyada", style: "'Zeyada', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Zeyada&display=swap" },
    { name: "Just Another Hand", style: "'Just Another Hand', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Just+Another+Hand&display=swap" },
    { name: "La Belle Aurore", style: "'La Belle Aurore', cursive", importUrl: "https://fonts.googleapis.com/css2?family=La+Belle+Aurore&display=swap" },
    { name: "Calligraffitti", style: "'Calligraffitti', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Calligraffitti&display=swap" },
    { name: "Shadows Into Light", style: "'Shadows Into Light', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Shadows+Into+Light&display=swap" },
    { name: "Waiting for the Sunrise", style: "'Waiting for the Sunrise', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Waiting+for+the+Sunrise&display=swap" },
    { name: "Indie Flower", style: "'Indie Flower', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Indie+Flower&display=swap" },
    { name: "Kalam", style: "'Kalam', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&display=swap" },
    
    // Stili più "Brush" / Moderni
    { name: "Pacifico", style: "'Pacifico', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Pacifico&display=swap" },
    { name: "Satisfy", style: "'Satisfy', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Satisfy&display=swap" },
    { name: "Yellowtail", style: "'Yellowtail', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Yellowtail&display=swap" },
    { name: "Rochester", style: "'Rochester', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Rochester&display=swap" },
    { name: "Montez", style: "'Montez', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Montez&display=swap" },
    { name: "Reenie Beanie", style: "'Reenie Beanie', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Reenie+Beanie&display=swap" },
    { name: "Bilbo Swash Caps", style: "'Bilbo Swash Caps', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Bilbo+Swash+Caps&display=swap" },
    { name: "Norican", style: "'Norican', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Norican&display=swap" },
    
    // Stili unici
    { name: "Amatic SC", style: "'Amatic SC', sans-serif", importUrl: "https://fonts.googleapis.com/css2?family=Amatic+SC:wght@400;700&display=swap" },
    { name: "Nanum Pen Script", style: "'Nanum Pen Script', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Nanum+Pen+Script&display=swap" },
    { name: "Gochi Hand", style: "'Gochi Hand', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Gochi+Hand&display=swap" },
    { name: "Liu Jian Mao Cao", style: "'Liu Jian Mao Cao', cursive", importUrl: "https://fonts.googleapis.com/css2?family=Liu+Jian+Mao+Cao&display=swap" },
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
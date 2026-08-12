console.log("bottom-panel.js loaded");

/**
 * Flask backend
 */
const BACKEND_URL = "http://127.0.0.1:5000";

/**
 * Learned words container
 */
const learnedWordsList = document.getElementById("learnedWordsList");

/**
 * Render learned words
 */
function renderLearnedWords(words) {

    if (!learnedWordsList) {
        console.error("learnedWordsList not found.");
        return;
    }

    learnedWordsList.innerHTML = "";

    const wordEntries = Object.entries(words);

    if (wordEntries.length === 0) {

        learnedWordsList.innerHTML = `
            <p class="empty-words">
                No learned words yet.
            </p>
        `;

        return;
    }

    wordEntries.forEach(([word, data]) => {

        const wordCard = document.createElement("div");

        wordCard.className = "word-card";

        wordCard.innerHTML = `
            <div>
                <strong>${word}</strong>
                <p>${data.meaning}</p>
            </div>

            <span class="word-tag">
                ${data.type === "learned" ? "Learned" : "Known"}
            </span>
        `;

        learnedWordsList.appendChild(wordCard);

    });

}

/**
 * Load learned words from Flask
 */
async function loadLearnedWords() {

    try {

        const response = await fetch(`${BACKEND_URL}/words`);

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        const words = await response.json();

        console.log("Learned words received:", words);

        renderLearnedWords(words);

    } catch (error) {

        console.error("Failed to load learned words:", error);

        if (learnedWordsList) {

            learnedWordsList.innerHTML = `
                <p class="empty-words">
                    Unable to load learned words.
                </p>
            `;

        }

    }

}

/**
 * View all learned words
 */
const viewWordsBtn = document.getElementById("viewWordsBtn");

if (viewWordsBtn) {

    viewWordsBtn.addEventListener("click", (event) => {

        event.preventDefault();

        loadLearnedWords();

    });

}

/**
 * Load words when page starts
 */
loadLearnedWords();

/**
 * Expose functions for other modules
 */
window.LearnedWords = {
    loadLearnedWords,
    renderLearnedWords,
};

console.log("Learned Words module ready.");
console.log("bottom-panel.js loaded");

const BACKEND_URL = "http://127.0.0.1:5000";

const learnedWordsList =
    document.getElementById("learnedWordsList");

const wordsLearnedElement =
    document.getElementById("wordsLearned");

const languagesCountElement =
    document.getElementById("languagesCount");

const streakCountElement =
    document.getElementById("streakCount");


/* =========================================
   LEARNED WORDS
========================================= */

function renderLearnedWords(words) {

    if (!learnedWordsList) {

        console.error(
            "learnedWordsList not found."
        );

        return;
    }


    learnedWordsList.innerHTML = "";


    const wordEntries =
        Object.entries(words);


    if (wordEntries.length === 0) {

        learnedWordsList.innerHTML = `
            <p class="empty-words">
                No learned words yet.
            </p>
        `;

        return;
    }


    wordEntries.forEach(([word, data]) => {

        const wordCard =
            document.createElement("div");


        wordCard.className =
            "word-card";


        wordCard.innerHTML = `
            <div>

                <strong>${word}</strong>

                <p>${data.meaning}</p>

            </div>

            <span class="word-tag">

                ${
                    data.type === "learned"
                        ? "Learned"
                        : "Known"
                }

            </span>
        `;


        learnedWordsList.appendChild(
            wordCard
        );

    });

}


/* =========================================
   LOAD LEARNED WORDS
========================================= */

async function loadLearnedWords() {

    try {

        const response =
            await fetch(
                `${BACKEND_URL}/words`
            );


        if (!response.ok) {

            throw new Error(
                `Server returned ${response.status}`
            );

        }


        const words =
            await response.json();


        console.log(
            "Learned words received:",
            words
        );


        renderLearnedWords(words);


    } catch (error) {

        console.error(
            "Failed to load learned words:",
            error
        );


        if (learnedWordsList) {

            learnedWordsList.innerHTML = `
                <p class="empty-words">
                    Unable to load learned words.
                </p>
            `;

        }

    }

}


/* =========================================
   LOAD STATISTICS
========================================= */

async function loadStatistics() {

    try {

        const response =
            await fetch(
                `${BACKEND_URL}/stats`
            );


        if (!response.ok) {

            throw new Error(
                `Server returned ${response.status}`
            );

        }


        const stats =
            await response.json();


        console.log(
            "Statistics received:",
            stats
        );


        if (wordsLearnedElement) {

            wordsLearnedElement.textContent =
                stats.wordsLearned;

        }


        if (languagesCountElement) {

            languagesCountElement.textContent =
                stats.languagesCount;

        }


        if (streakCountElement) {

            streakCountElement.textContent =
                stats.streakCount;

        }

    } catch (error) {

        console.error(
            "Failed to load statistics:",
            error
        );

    }

}


/* =========================================
   VIEW ALL WORDS
========================================= */

const viewWordsBtn =
    document.getElementById(
        "viewWordsBtn"
    );


if (viewWordsBtn) {

    viewWordsBtn.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            loadLearnedWords();

        }
    );

}


/* =========================================
   QUICK ACTIONS
========================================= */

const actionButtons =
    document.querySelectorAll(
        ".action-card"
    );


actionButtons.forEach((button) => {

    button.addEventListener(
        "click",
        () => {

            const action =
                button.dataset.action;


            /* ---------------------------------
               TRANSLATE
            --------------------------------- */

            if (action === "translate") {

                if (window.Chat &&
                    window.Chat.addAIMessage) {

                    window.Chat.addAIMessage(
                        "🌍 Translation mode is ready. " +
                        "Type a sentence and start it with " +
                        "\"translate\"."
                    );

                }


                const messageInput =
                    document.getElementById(
                        "messageInput"
                    );


                if (messageInput) {

                    messageInput.value =
                        "translate ";

                    messageInput.focus();

                }

            }


            /* ---------------------------------
               LEARN
            --------------------------------- */

            if (action === "learn") {

                if (window.Chat &&
                    window.Chat.addAIMessage) {

                    window.Chat.addAIMessage(
                        "📚 Learning mode is ready. " +
                        "Use: teach word = meaning | language"
                    );

                }


                const messageInput =
                    document.getElementById(
                        "messageInput"
                    );


                if (messageInput) {

                    messageInput.value =
                        "teach ";

                    messageInput.focus();

                }

            }


            /* ---------------------------------
               SPEAK
            --------------------------------- */

            if (action === "speak") {

                if (window.Chat &&
                    window.Chat.addAIMessage) {

                    window.Chat.addAIMessage(
                        "🎤 Voice input will be added soon."
                    );

                }

            }


            /* ---------------------------------
               QUIZ
            --------------------------------- */

            if (action === "quiz") {

                if (window.Chat &&
                    window.Chat.addAIMessage) {

                    window.Chat.addAIMessage(
                        "🏆 Quiz mode will be added soon."
                    );

                }

            }

        }
    );

});


/* =========================================
   INITIAL LOAD
========================================= */

loadLearnedWords();

loadStatistics();


/* =========================================
   PUBLIC MODULE
========================================= */

window.LearnedWords = {

    loadLearnedWords,

    renderLearnedWords,

    loadStatistics,

};


console.log(
    "Learned Words module ready."
);
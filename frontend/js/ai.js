console.log("ai.js loaded");

/* =========================================
   FLASK BACKEND URL
========================================= */

const API_URL = "http://127.0.0.1:5000";


/* =========================================
   SEND MESSAGE TO FLASK
========================================= */

async function getAIResponse(message) {

    try {

        const response = await fetch(`${API_URL}/chat`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                message: message,
            }),

        });


        if (!response.ok) {

            throw new Error(
                `Server returned ${response.status}`
            );

        }


        const data = await response.json();

        return data.reply;


    } catch (error) {

        console.error("AI request failed:", error);

        return (
            "Sorry, I couldn't connect to Kobus-AI right now."
        );

    }

}


/* =========================================
   TYPING INDICATOR
========================================= */

function showTypingIndicator() {

    if (
        window.Chat &&
        window.Chat.showTyping
    ) {

        window.Chat.showTyping();

    }

}


function hideTypingIndicator() {

    if (
        window.Chat &&
        window.Chat.hideTyping
    ) {

        window.Chat.hideTyping();

    }

}


/* =========================================
   REFRESH LEARNED WORDS
========================================= */

async function refreshLearningData() {

    if (
        window.LearnedWords &&
        window.LearnedWords.loadLearnedWords
    ) {

        await window.LearnedWords.loadLearnedWords();

    }


    if (
        window.LearnedWords &&
        window.LearnedWords.loadStatistics
    ) {

        await window.LearnedWords.loadStatistics();

    }

}


/* =========================================
   CHECK IF MESSAGE IS A TEACH COMMAND
========================================= */

function isTeachingMessage(message) {

    return message
        .trim()
        .toLowerCase()
        .startsWith("teach ");

}


/* =========================================
   SEND MESSAGE AND DISPLAY AI RESPONSE
========================================= */

async function respond(message) {

    if (
        !message ||
        message.trim() === ""
    ) {

        return;

    }


    showTypingIndicator();


    try {

        const reply = await getAIResponse(message);


        hideTypingIndicator();


        if (
            window.Chat &&
            window.Chat.addAIMessage
        ) {

            window.Chat.addAIMessage(reply);

        } else {

            console.error(
                "Chat.addAIMessage is not available."
            );

        }


        /* -----------------------------------------
           Refresh learning data after teaching
        ----------------------------------------- */

        if (isTeachingMessage(message)) {

            await refreshLearningData();

        }


    } catch (error) {

        hideTypingIndicator();

        console.error(
            "AI response error:",
            error
        );

    }

}


/* =========================================
   PUBLIC AI MODULE
========================================= */

window.AI = {

    getAIResponse,

    respond,

    showTypingIndicator,

    hideTypingIndicator,

    refreshLearningData,

};


console.log("AI module ready.");
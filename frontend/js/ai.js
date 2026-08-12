console.log("ai.js loaded");

/**
 * Flask backend URL
 */
const API_URL = "http://127.0.0.1:5000";

/**
 * Send a message to the Flask backend
 */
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
            throw new Error(`Server returned ${response.status}`);
        }

        const data = await response.json();

        return data.reply;

    } catch (error) {

        console.error("AI request failed:", error);

        return "Sorry, I couldn't connect to Kobus-AI right now.";
    }
}

/**
 * Show typing indicator
 */
function showTypingIndicator() {

    if (window.Chat && window.Chat.showTyping) {
        window.Chat.showTyping();
    }

}

/**
 * Hide typing indicator
 */
function hideTypingIndicator() {

    if (window.Chat && window.Chat.hideTyping) {
        window.Chat.hideTyping();
    }

}

/**
 * Send user message to Flask and display AI response
 */
async function respond(message) {

    if (!message || message.trim() === "") {
        return;
    }

    showTypingIndicator();

    try {

        const reply = await getAIResponse(message);

        hideTypingIndicator();

        if (window.Chat && window.Chat.addAIMessage) {

            window.Chat.addAIMessage(reply);

        } else {

            console.error("Chat.addAIMessage is not available.");

        }

    } catch (error) {

        hideTypingIndicator();

        console.error("AI response error:", error);

    }

}

/**
 * Expose AI functions globally
 */
window.AI = {
    getAIResponse,
    respond,
    showTypingIndicator,
    hideTypingIndicator,
};

console.log("AI module ready:", window.AI);
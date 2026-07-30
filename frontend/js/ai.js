/**
 * Generate AI response
 */
function respond(userMessage) {

    window.Chat.addTypingIndicator();

    const message = userMessage.toLowerCase().trim();

    let reply = getReply(message);

    setTimeout(() => {

        window.Chat.removeTypingIndicator();

        window.Chat.addAIMessage(reply);

    }, 1500);

}

/**
 * Decide what Kobus should say
 */
function getReply(message) {

    if (message === "hello" || message === "hi") {

        return "Hello Katlego! 👋";

    }

    if (message === "how are you") {

        return "I'm doing great! How can I help you today?";

    }

    if (message === "who are you") {

        return "I'm Kobus-AI, your South African language assistant.";

    }

    if (message === "translate metsi") {

        return "\"Metsi\" means Water 💧";

    }

    return "I'm still learning. 😊";

}

/**
 * Expose AI
 */
window.AI = {
    respond,
};
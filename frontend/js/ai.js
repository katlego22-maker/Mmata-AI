/**
 * ==========================================
 * KOBUS KNOWLEDGE BASE
 * ==========================================
 */

const knowledge = {

    hello: "Hello Katlego! 👋",

    hi: "Hi Katlego! 👋",

    "how are you":
        "I'm doing well. Thanks for asking!",

    "who are you":
        "I'm Kobus-AI, your South African Language Assistant.",

    "translate metsi":
        '"Metsi" means "Water". 💧',

    help: `I can currently help with:

• Greetings
• Basic translations
• Learning words

More features are coming soon.`

};

/**
 * ==========================================
 * GENERATE AI RESPONSE
 * ==========================================
 */

function respond(userMessage) {

    window.Chat.addTypingIndicator();

    const reply = getReply(userMessage);

    setTimeout(() => {

        window.Chat.removeTypingIndicator();

        window.Chat.addAIMessage(reply);

    }, 1500);

}

/**
 * ==========================================
 * GET AI REPLY
 * ==========================================
 */

function getReply(userMessage) {

    const message = userMessage
        .toLowerCase()
        .trim();

    return knowledge[message] || "Sorry, I'm still learning that. 😊";

}

/**
 * ==========================================
 * EXPOSE AI
 * ==========================================
 */

window.AI = {
    respond,
};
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

    }, 1200);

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

    /* ==========================
       TEACH NEW WORD
    ========================== */

    if (message.startsWith("teach ")) {

        const parts = message.split(" ");

        if (parts.length >= 3) {

            const word = parts[1];

            const meaning = parts.slice(2).join(" ");

            window.Knowledge.translations[word] = meaning;

            return `✅ I learned:\n\n${word} → ${meaning}`;

        }

        return "Usage:\nteach <word> <meaning>";

    }

    /* ==========================
       GREETINGS
    ========================== */

    if (window.Knowledge.greetings[message]) {

        return window.Knowledge.greetings[message];

    }

    /* ==========================
       QUESTIONS
    ========================== */

    if (window.Knowledge.questions[message]) {

        return window.Knowledge.questions[message];

    }

    /* ==========================
       COMMANDS
    ========================== */

    if (window.Knowledge.commands[message]) {

        return window.Knowledge.commands[message];

    }

    /* ==========================
       TRANSLATION
    ========================== */

    if (message.startsWith("translate ")) {

        const word = message.replace("translate ", "").trim();

        if (window.Knowledge.translations[word]) {

            return `"${word}" means "${window.Knowledge.translations[word]}".`;

        }

        return `I don't know the word "${word}" yet.`;

    }

    return "Sorry, I'm still learning that. 😊";

}

/**
 * ==========================================
 * EXPOSE AI
 * ==========================================
 */

window.AI = {

    respond,

};
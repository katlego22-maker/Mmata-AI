console.log("input.js loaded");

const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");

if (messageInput && sendButton) {

    /**
     * Send current message
     */
    async function sendMessage() {

        const text = messageInput.value.trim();

        if (text === "") {
            return;
        }

        /**
         * Display user's message
         */
        if (window.Chat && window.Chat.addUserMessage) {

            window.Chat.addUserMessage(text);

        } else {

            console.error("Chat.addUserMessage is not available.");

            return;
        }

        /**
         * Clear input
         */
        messageInput.value = "";

        messageInput.focus();

        /**
         * Ask Flask / Mmata AI for a response
         */
        if (window.AI && window.AI.respond) {

            await window.AI.respond(text);

        } else {

            console.error("AI.respond is not available.");

        }

    }

    /**
     * Send button
     */
    sendButton.addEventListener("click", sendMessage);

    /**
     * Press Enter to send
     */
    messageInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

            event.preventDefault();

            sendMessage();

        }

    });

}
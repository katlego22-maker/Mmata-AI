console.log("input.js loaded");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");

if (messageInput && sendButton) {

    /**
     * Send current message
     */
    function sendMessage() {

        const text = messageInput.value.trim();

        if (text === "") return;

        window.Chat.addUserMessage(text);

        window.AI.respond(text);

        messageInput.value = "";

        messageInput.focus();

    }

    /**
     * Send button
     */
    sendButton.addEventListener("click", sendMessage);

    /**
     * Press Enter
     */
    messageInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

            event.preventDefault();

            sendMessage();

        }

    });

}
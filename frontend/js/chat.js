console.log("chat.js loaded");
const chatMessages = document.getElementById("chatMessages");

if (chatMessages) {

    function getCurrentTime() {

        const now = new Date();

        return now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

    }

    function scrollToBottom() {

        chatMessages.scrollTop = chatMessages.scrollHeight;

    }

    function addUserMessage(text) {

        const message = document.createElement("div");

        message.className = "message user-message";

        message.innerHTML = `
            <div class="message-content">

                <div class="message-bubble">
                    <p>${text}</p>
                </div>

                <span class="message-time">
                    ${getCurrentTime()}
                </span>

            </div>
        `;

        chatMessages.appendChild(message);

        scrollToBottom();

    }

    /**
 * Create an AI message
 */
function addAIMessage(text) {

    const message = document.createElement("div");

    message.className = "message ai-message";

    message.innerHTML = `
        <div class="avatar-circle">
            <img
                src="assets/Screenshot 2026-07-09 224221.png"
                alt="Kobus AI"
            />
        </div>

        <div class="message-content">

            <div class="message-bubble">
                <p>${text}</p>
            </div>

            <span class="message-time">
                ${getCurrentTime()}
            </span>

        </div>
    `;

    chatMessages.appendChild(message);

    scrollToBottom();

}

/**
 * Show typing indicator
 */
function addTypingIndicator() {

    const typing = document.createElement("div");

    typing.className = "message ai-message";

    typing.id = "typingIndicator";

    typing.innerHTML = `
        <div class="avatar-circle">

            <img
                src="assets/Screenshot 2026-07-09 224221.png"
                alt="Kobus AI"
            />

        </div>

        <div class="message-content">

            <div class="message-bubble">

                <p>Typing...</p>

            </div>

        </div>
    `;

    chatMessages.appendChild(typing);

    scrollToBottom();

}

/**
 * Remove typing indicator
 */
function removeTypingIndicator() {

    const typing = document.getElementById("typingIndicator");

    if (typing) {

        typing.remove();

    }

}

   window.Chat = {
    addUserMessage,
    addAIMessage,
    addTypingIndicator,
    removeTypingIndicator,
    scrollToBottom,
    getCurrentTime,
};

}
console.log(window.Chat);
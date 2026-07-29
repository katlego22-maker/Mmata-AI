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

    window.Chat = {
        addUserMessage,
        scrollToBottom,
        getCurrentTime,
    };

}
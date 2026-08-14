console.log("chat.js loaded");

const chatMessages =
    document.getElementById("chatMessages");

const chatSection =
    document.querySelector(".chat-section");


if (chatMessages) {


    /* =========================================
       CURRENT TIME
    ========================================= */

    function getCurrentTime() {

        const now = new Date();

        return now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

    }


    /* =========================================
       SCROLL CHAT TO CURRENT MESSAGE
    ========================================= */

    function scrollToBottom() {

        if (chatSection) {

            chatSection.scrollTo({
                top: chatSection.scrollHeight,
                behavior: "smooth"
            });

            return;
        }


        /* Fallback */

        chatMessages.scrollTo({
            top: chatMessages.scrollHeight,
            behavior: "smooth"
        });

    }


    /* =========================================
       ADD USER MESSAGE
    ========================================= */

    function addUserMessage(text) {

        const message =
            document.createElement("div");

        message.className =
            "message user-message";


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


        /*
         * Wait for the browser to render
         * the new message before scrolling.
         */

        requestAnimationFrame(() => {

            scrollToBottom();

        });

    }


    /* =========================================
       ADD AI MESSAGE
    ========================================= */

    function addAIMessage(text) {

        const message =
            document.createElement("div");

        message.className =
            "message ai-message";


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


        requestAnimationFrame(() => {

            scrollToBottom();

        });

    }


    /* =========================================
       SHOW TYPING INDICATOR
    ========================================= */

    function addTypingIndicator() {

        const existingTyping =
            document.getElementById(
                "typingIndicator"
            );


        if (existingTyping) {

            return;

        }


        const typing =
            document.createElement("div");

        typing.className =
            "message ai-message";

        typing.id =
            "typingIndicator";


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


        requestAnimationFrame(() => {

            scrollToBottom();

        });

    }


    /* =========================================
       REMOVE TYPING INDICATOR
    ========================================= */

    function removeTypingIndicator() {

        const typing =
            document.getElementById(
                "typingIndicator"
            );


        if (typing) {

            typing.remove();

        }

    }


    /* =========================================
       PUBLIC CHAT MODULE
    ========================================= */

    window.Chat = {

        addUserMessage,

        addAIMessage,

        addTypingIndicator,

        removeTypingIndicator,

        scrollToBottom,

        getCurrentTime,

    };


}


console.log(
    "Chat module ready:",
    window.Chat
);
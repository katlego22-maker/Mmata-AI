const chatBox = document.getElementById("chat-box");
const button = document.getElementById("send-btn");
const input = document.getElementById("user-input");

button.addEventListener("click", sendMessage);

async function sendMessage() {

    const message = input.value.trim();

    if (message === "") return;

    // User message
    const userMessage = document.createElement("div");
    userMessage.className = "message user-message";
    userMessage.textContent = message;

    chatBox.appendChild(userMessage);

    input.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        const response = await fetch("http://127.0.0.1:5000/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();

        // AI message
        const botMessage = document.createElement("div");
        botMessage.className = "message bot-message";
        botMessage.textContent = "🤖 " + data.reply;

        chatBox.appendChild(botMessage);

        chatBox.scrollTop = chatBox.scrollHeight;

    } catch (error) {

        const errorMessage = document.createElement("div");
        errorMessage.className = "message bot-message";
        errorMessage.textContent = "🤖 Connection failed.";

        chatBox.appendChild(errorMessage);

        chatBox.scrollTop = chatBox.scrollHeight;

        console.error(error);

    }

}

input.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        sendMessage();

    }

});
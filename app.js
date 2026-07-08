const chatBox = document.getElementById("chat-box");
const button = document.getElementById("send-btn");
const input = document.getElementById("user-input");
const wordsList = document.getElementById("words-list");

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

        const response = await fetch("https://kobus-ai.onrender.com/chat", {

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

        // Refresh learned words
        loadWords();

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

async function loadWords() {

    try {

        const response = await fetch("https://kobus-ai.onrender.com/words");

        const words = await response.json();

        wordsList.innerHTML = "";

        for (const word in words) {

            const item = document.createElement("div");

            item.className = "word-card";

            item.innerHTML = `
                <h3>${word}</h3>

                <p><strong>Meaning:</strong> ${words[word].meaning}</p>

                <small>Type: ${words[word].type}</small>
            `;

            wordsList.appendChild(item);

        }

    } catch (error) {

        console.error(error);

    }

}

input.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        sendMessage();

    }

});

// Load learned words when the page opens
loadWords();
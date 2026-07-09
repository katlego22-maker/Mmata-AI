const chatBox = document.getElementById("chat-box");
const button = document.getElementById("send-btn");
const input = document.getElementById("user-input");

const wordsList = document.getElementById("words-list");

const typingIndicator = document.getElementById("typing-indicator");
const loadingBox = document.getElementById("loading-box");

// ===================================
// API
// ===================================

const API = "https://kobus-ai.onrender.com";

// ===================================
// Send Button
// ===================================

button.addEventListener("click", sendMessage);

input.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        sendMessage();

    }

});

// ===================================
// Send Message
// ===================================

async function sendMessage() {

    const message = input.value.trim();

    if (message === "") return;

    addUserMessage(message);

    input.value = "";

    input.focus();

    loadingBox.classList.remove("hidden");

    typingIndicator.classList.add("hidden");

    try {

        const response = await fetch(`${API}/chat`, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                message: message

            })

        });

        loadingBox.classList.add("hidden");

        typingIndicator.classList.remove("hidden");

        const data = await response.json();

        // small delay to simulate thinking

        setTimeout(() => {

            typingIndicator.classList.add("hidden");

            addBotMessage(data.reply);

        }, 700);

        if (message.toLowerCase().startsWith("teach ")) {

            setTimeout(loadWords, 800);

        }

    }

    catch (error) {

        loadingBox.classList.add("hidden");

        typingIndicator.classList.add("hidden");

        addBotMessage("Connection failed. Please try again.");

        console.error(error);

    }

}

// ===================================
// User Bubble
// ===================================

function addUserMessage(text) {

    const message = document.createElement("div");

    message.className = "message user-message";

    message.textContent = text;

    chatBox.appendChild(message);

    scrollChat();

}

// ===================================
// Bot Bubble
// ===================================

function addBotMessage(text) {

    const message = document.createElement("div");

    message.className = "message bot-message";

    message.innerHTML = "🤖 " + text.replace(/\n/g, "<br>");

    chatBox.appendChild(message);

    scrollChat();

}

// ===================================
// Scroll
// ===================================

function scrollChat() {

    chatBox.scrollTop = chatBox.scrollHeight;

}

// ===================================
// Load Learned Words
// ===================================

async function loadWords() {

    try {

        const response = await fetch(`${API}/words`);

        const words = await response.json();

        wordsList.innerHTML = "";

        const keys = Object.keys(words);

        if (keys.length === 0) {

            wordsList.innerHTML =

            `<div class="word-card">

                <h3>No words yet</h3>

                <p>Teach Kobus-AI a new word to get started.</p>

            </div>`;

            return;

        }

        keys.forEach(word => {

            const card = document.createElement("div");

            card.className = "word-card";

            card.innerHTML = `

                <h3>${word}</h3>

                <p>${words[word].meaning}</p>

                <small>🟢 Learned</small>

            `;

            wordsList.appendChild(card);

        });

    }

    catch (error) {

        console.error(error);

    }

}

// ===================================
// Initial Load
// ===================================

loadWords();

input.focus();
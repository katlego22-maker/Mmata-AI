const chatBox = document.getElementById("chat-box");
const button = document.getElementById("send-btn");
const input = document.getElementById("user-input");

button.addEventListener("click", sendMessage);

async function sendMessage() {

    const message = input.value.trim();

    if (message === "") return;

    chatBox.innerHTML += `
        <p><strong>You:</strong> ${message}</p>
    `;

    input.value = "";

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

        chatBox.innerHTML += `
            <p><strong>Mmata AI:</strong> ${data.reply}</p>
        `;

        chatBox.scrollTop = chatBox.scrollHeight;

    } catch (error) {

        chatBox.innerHTML += `
            <p><strong>Mmata AI:</strong> Connection failed.</p>
        `;

        console.error(error);

    }

}
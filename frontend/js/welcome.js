const exampleButtons = document.querySelectorAll(".welcome-examples button");

const messageInput = document.getElementById("messageInput");

exampleButtons.forEach((button) => {

    button.addEventListener("click", () => {

        messageInput.value = button.dataset.prompt;

        messageInput.focus();

        messageInput.select();

    });

});

messageInput.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        messageInput.value = "";

    }

});
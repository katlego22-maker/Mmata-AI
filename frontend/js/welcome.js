console.log("welcome.js loaded");

const exampleButtons = document.querySelectorAll(".welcome-examples button");

exampleButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const input = document.getElementById("messageInput");

        if (!input) return;

        input.value = button.textContent;

        input.focus();

        input.select();

    });

});
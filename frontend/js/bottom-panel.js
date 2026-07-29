const actionButtons = document.querySelectorAll(".action-card");

actionButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const action = button.dataset.action;

        console.log(action);

    });

});

const viewWordsBtn = document.getElementById("viewWordsBtn");

if (viewWordsBtn) {

    viewWordsBtn.addEventListener("click", (event) => {

        event.preventDefault();

        console.log("View all learned words");

    });

}
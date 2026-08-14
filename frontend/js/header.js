console.log("header.js loaded");


/* =========================================
   THEME BUTTON
========================================= */

const themeButton =
    document.getElementById("themeButton");


/* =========================================
   APPLY THEME
========================================= */

function applyTheme(theme) {

    if (theme === "dark") {

        document.body.classList.add("dark-mode");

        if (themeButton) {

            themeButton.textContent = "☀️";

            themeButton.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

        }

    } else {

        document.body.classList.remove("dark-mode");

        if (themeButton) {

            themeButton.textContent = "🌙";

            themeButton.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

        }

    }

}


/* =========================================
   TOGGLE THEME
========================================= */

function toggleTheme() {

    const isDark =
        document.body.classList.contains(
            "dark-mode"
        );


    const newTheme =
        isDark ? "light" : "dark";


    applyTheme(newTheme);


    localStorage.setItem(
        "kobus-theme",
        newTheme
    );

}


/* =========================================
   BUTTON EVENT
========================================= */

if (themeButton) {

    themeButton.addEventListener(
        "click",
        toggleTheme
    );

}


/* =========================================
   LOAD SAVED THEME
========================================= */

const savedTheme =
    localStorage.getItem("kobus-theme");


if (savedTheme === "dark") {

    applyTheme("dark");

} else {

    applyTheme("light");

}


console.log("Theme system ready.");
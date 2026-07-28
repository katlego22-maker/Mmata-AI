const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(menuItem => {
            menuItem.classList.remove("active");
        });

        item.classList.add("active");

    });

});
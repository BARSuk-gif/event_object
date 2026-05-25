const dropdowns = document.querySelectorAll(".dropdown")

dropdowns.forEach(dropdown => {
    const dropdownValue = dropdown.querySelector(".dropdown__value");
    const dropdownList = dropdown.querySelector(".dropdown__list");
    const dropdownItems = [...dropdown.querySelectorAll(".dropdown__item")];

    // Открытие/закрытие списка по клику на кнопку
    dropdownValue.addEventListener("click", (ev) => {
        ev.stopPropagation();

        // Закрываем все списки на странице
        document.querySelectorAll(".dropdown__list_active").forEach(list => {
            if (list !== dropdownList) {
                list.classList.remove("dropdown__list_active");
            }            
        });
        // Открываем текущий
        dropdownList.classList.add("dropdown__list_active");
    });

    dropdownItems.forEach(item => {
        const link = item.querySelector(".dropdown__link");

        link.addEventListener("click", (el) => {
            el.preventDefault();   // запрещаем переход по ссылке

            dropdownValue.textContent = link.textContent; // получаем текст выбранного пункта

            // Закрываем список
            dropdownList.classList.remove("dropdown__list_active");
        });
    });
});

// закрытие списка при клике вне dropdown
document.addEventListener("click", (el) => {
    const isClickDropdown = el.target.closest(".dropdown");

    if (!isClickDropdown) {
        const activeList = document.querySelectorAll(".dropdown__list_active");
        activeList.forEach(list => {
            list.classList.remove("dropdown__list_active")
        });
    }
});









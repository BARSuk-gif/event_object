const tabs = [...document.querySelectorAll(".tab")];
const contents = [...document.querySelectorAll(".tab__content")];

function switchTab(cluckedIndex) {
	document.querySelectorAll(".tab_active").forEach(item => {
		item.classList.remove("tab_active");
	});

	document.querySelectorAll(".tab__content_active").forEach(item => {
		item.classList.remove("tab__content_active");
	});

	tabs[cluckedIndex].classList.add("tab_active");
	contents[cluckedIndex].classList.add("tab__content_active");
};


tabs.forEach((tab, index) => {
	tab.addEventListener("click", () => {switchTab(index)});
});
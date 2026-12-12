const themeToggle = document.querySelector("#theme-toggle");
const rootElement = document.documentElement;

const handleThemeChange = () => {
    if (themeToggle.checked) {
        rootElement.dataset.theme = "light";
    } else {
        rootElement.dataset.theme = "dark";
    }
};

themeToggle.addEventListener("change", handleThemeChange);
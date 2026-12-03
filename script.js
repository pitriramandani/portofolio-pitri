
const languageBtn = document.getElementById("languageBtn");

let currentLanguage = "id";

function changeLanguage(language) {
    currentLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-id][data-en]").forEach(function (element) {
        element.textContent = element.getAttribute("data-" + language);
    });

    languageBtn.textContent = language.toUpperCase();
}

// Bahasa awal
changeLanguage("id");

// Klik untuk berganti bahasa
languageBtn.addEventListener("click", function () {
    if (currentLanguage === "id") {
        changeLanguage("en");
    } else {
        changeLanguage("id");
    }
});

// THEME SWITCHER
const themeBtn = document.getElementById("themeBtn");
const themeMenu = document.getElementById("themeMenu");

const themes = {
    dark: {
        bg: "#0f172a",
        card: "#151f33",
        text: "#f1f5f9",
        accent: "#8b9cff"
    },

    light: {
        bg: "#f5f6fa",
        card: "#ffffff",
        text: "#263248",
        accent: "#6278d9"
    },

    lavender: {
        bg: "#f3edff",
        card: "#ffffff",
        text: "#493b65",
        accent: "#a17bd8"
    },

    blue: {
        bg: "#eaf5ff",
        card: "#ffffff",
        text: "#183b5b",
        accent: "#2587c9"
    }
};

function changeTheme(themeName) {
    const theme = themes[themeName];

    if (!theme) return;

    document.documentElement.style.setProperty("--bg-color", theme.bg);
    document.documentElement.style.setProperty("--card-bg", theme.card);
    document.documentElement.style.setProperty("--text-color", theme.text);
    document.documentElement.style.setProperty("--accent-color", theme.accent);

    document.body.style.backgroundColor = theme.bg;
    document.body.style.color = theme.text;

    localStorage.setItem("selectedTheme", themeName);
}



// GALAXY NIGHT THEME
document.documentElement.style.setProperty("--bg-color", "#0B1026");
document.documentElement.style.setProperty("--card-bg", "#171D3B");
document.documentElement.style.setProperty("--text-color", "#F1F2FF");
document.documentElement.style.setProperty("--accent-color", "#A99BFF");

// LIGHT MODE & DARK MODE
const modeBtn = document.getElementById("modeBtn");

modeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        modeBtn.textContent = "🌙 Dark Mode";
    } else {
        modeBtn.textContent = "☀️ Light Mode";
    }
});


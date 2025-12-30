// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const toggleBtn = document.getElementById("theme-toggle");
const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

// Load saved theme
const currentTheme = localStorage.getItem("theme");
if (currentTheme == "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
} else if (currentTheme == "light") {
    document.documentElement.setAttribute("data-theme", "light");
}

toggleBtn.addEventListener("click", function () {
    let theme = document.documentElement.getAttribute("data-theme");
    if (theme === "dark") {
        theme = "light";
    } else {
        theme = "dark";
    }

    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
});

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

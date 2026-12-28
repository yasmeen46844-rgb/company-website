const themeButton = document.querySelector('[data-theme-toggle]');
const savedTheme = localStorage.getItem('theme');
const systemTheme = window.matchMedia('(prefers-color-scheme:dark)').matches;
const theme = savedTheme || (systemTheme ? 'dark' : 'light');
root.dataset.theme = theme;
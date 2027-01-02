// Apply the stored theme before the page renders.
try {
  const theme = localStorage.getItem("genesisdocs-theme");

  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
} catch {
  // Fall back to the system colour preference.
}

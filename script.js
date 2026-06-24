const themeToggle = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  body.classList.add("dark");
  themeToggle.textContent = "☀️ Mode clair";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    themeToggle.textContent = "☀️ Mode clair";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙 Mode sombre";
    localStorage.setItem("theme", "light");
  }
});

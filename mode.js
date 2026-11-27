// Get elements
const btn = document.getElementById("themeBtn");
const icon = document.getElementById("themeIcon");
const text = document.getElementById("themeText");
const modeStatus = document.getElementById("modeStatus");

// Arrow function to toggle theme
const toggleTheme = () => {
  document.body.classList.toggle("dark-mode");

  // Check if dark mode is ON
  const isDark = document.body.classList.contains("dark-mode");

  // Arrow function to update button + text in body
  const updateButton = () => {
    if (isDark) {
      icon.className = "fa-sharp-duotone fa-solid fa-brightness-low";
      text.textContent = "Light Mode";
      modeStatus.textContent = "THIS IS DARK MODE";
    } else {
      icon.className = "fa-solid fa-moon";
      text.textContent = "Dark Mode";
      modeStatus.textContent = "THIS IS LIGHT MODE";
    }
  };

  updateButton();
};

// Add event using arrow function
btn.addEventListener("click", () => toggleTheme());
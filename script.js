document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // 2. Game Category Filtering
  const tabButtons = document.querySelectorAll(".tab-btn");
  const gameCards = document.querySelectorAll(".game-card");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active state
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      gameCards.forEach((card) => {
        if (
          filterValue === "all" ||
          card.getAttribute("data-category") === filterValue
        ) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 3. Play Now Quick Modal Trigger
  const playNowBtn = document.getElementById("playNowBtn");
  if (playNowBtn) {
    playNowBtn.addEventListener("click", () => {
      alert("Welcome to NEXUS Launcher! Downloading latest patch...");
    });
  }
});
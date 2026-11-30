
/* =========================================
   1. UPDATE THE FOOTER YEAR
========================================= */

// Find the year element in the HTML
const yearElement = document.getElementById("current-year");

// Get the current year automatically
const currentYear = new Date().getFullYear();

// Display the year in the footer
yearElement.textContent = currentYear;


// =========================================
// BACKGROUND MUSIC PLAYER
// =========================================

const backgroundMusic = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const musicVolume = document.getElementById("music-volume");
const musicStatus = document.getElementById("music-status");

// Set the starting volume to 30%
backgroundMusic.volume = 0.3;

// Play or Pause Music
musicToggle.addEventListener("click", async () => {

    if (backgroundMusic.paused) {

        try {
            await backgroundMusic.play();

            musicToggle.textContent = "Ⅱ";
            musicToggle.setAttribute("aria-label", "Pause background music");
            musicStatus.textContent = "Now Playing";

        } catch (error) {
            musicStatus.textContent = "Unable to play";
        }

    } else {

        backgroundMusic.pause();

        musicToggle.textContent = "▶";
        musicToggle.setAttribute("aria-label", "Play background music");
        musicStatus.textContent = "Music Paused";

    }

});

// Adjust Music Volume
musicVolume.addEventListener("input", () => {

    backgroundMusic.volume = musicVolume.value / 100;

});


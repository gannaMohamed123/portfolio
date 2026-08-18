// External JS File
// Event listener on DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {
    
    // Select the EXPLORE button using querySelector
    const exploreButton = document.querySelector("#exploreBtn");

    // Add click event listener to scroll to properties section
    if (exploreButton) {
        exploreButton.addEventListener("click", function () {
            const propertiesSection = document.querySelector("#properties");
            if (propertiesSection) {
                propertiesSection.scrollIntoView();
            }
        });
    }
});

// Function to handle adding items to favorite (Inline Event Handling Example)
function toggleFavorite(buttonElement) {
    if (buttonElement.innerHTML.includes("Favorite ♡")) {
        buttonElement.innerHTML = "<b>Favorited ♥</b>";
        buttonElement.style.backgroundColor = "#2c3e50";
        buttonElement.style.color = "#ffffff";
        alert("Added to your favorites!");
    } else {
        buttonElement.innerHTML = "<b>Favorite ♡</b>";
        buttonElement.style.backgroundColor = "transparent";
        buttonElement.style.color = "#2c3e50";
    }
}
const openingVideo = document.getElementById("opening-video");
const openingScreen = document.getElementById("opening-screen");
const mainContent = document.getElementById("main-content");

openingVideo.addEventListener("ended",()=> {
    openingScreen.style.display = "none";
    mainContent.classList.remove("hidden");
});
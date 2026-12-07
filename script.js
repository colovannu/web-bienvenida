const welcomeButton = document.getElementById("welcomeButton");
const message = document.getElementById("message");

welcomeButton.addEventListener("click", () => {
  message.textContent = "¡Genial! Ya puedes comenzar. ✨";
  welcomeButton.textContent = "¡Listo!";
});

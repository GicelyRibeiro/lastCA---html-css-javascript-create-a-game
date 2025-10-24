//these functionalities is about the index.html
    
const submitButton = document.getElementById("submitButton");
const player1Input = document.getElementById("player1-name");
const player2Input = document.getElementById("player2-name");
const startScreen = document.getElementById("start-screen");
  
// Function for when players input their names and click start
// The names will disappear, and a message will pop up if one player is missing
submitButton.addEventListener("click", () => {
  const player1name = player1Input.value.trim();
  const player2name = player2Input.value.trim();
  
  if (!player1name || !player2name) {
    alert("Please, you must need to put two players' names.");
    return;
  }
  
// Store player names in localStorage for use in the game page
  localStorage.setItem("player1", player1name);
  localStorage.setItem("player2", player2name);
  
// Redirect to the game page
   window.location.href = "game.html";
});
  
// This function changes the color of the start button on hover
submitButton.addEventListener("mouseover", () => {
  submitButton.style.backgroundColor = "red";
});
  
submitButton.addEventListener("mouseout", () => {
  submitButton.style.backgroundColor = "#333";
});
  
// Function to start the game, which shows an alert with the players' names
function startGame(p1, p2) {
  alert(`Game starting: ${p1} vs ${p2}`);
  console.log("Game starting with:", p1, p2);
}
  
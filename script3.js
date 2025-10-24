//tentar usar array para criar os numeros (0,0,1,1 ...) depois usar random
//https://chatgpt.com/share/68237448-6094-8009-9742-f4adc309918e
// improved my java to make the game works... this code works but the numbers is not on the center, so is difficult to see
// https://chatgpt.com/share/68237448-6094-8009-9742-f4adc309918e
// i improce to put the numbers on the center, but the colors doesnt change
//https://chatgpt.com/canvas/shared/682378c559c08191b0040da1cc6961d8
//last improviment about color-- when player one clicks will be green and player two red and desappear
//https://chatgpt.com/share/68237448-6094-8009-9742-f4adc309918e

document.addEventListener("DOMContentLoaded", () => {
  const hexGrid = document.getElementById("hex-grid");
  const playerTurn = document.getElementById("player-turn");
  const player1Score = document.getElementById("player1-score");
  const player2Score = document.getElementById("player2-score");
  const player1Label = document.getElementById("player1-label");
  const player2Label = document.getElementById("player2-label");

  const player1 = localStorage.getItem("player1") || "Player 1";
  const player2 = localStorage.getItem("player2") || "Player 2";

  player1Label.textContent = player1;
  player2Label.textContent = player2;
  playerTurn.textContent = `${player1}'s Turn`;
  playerTurn.style.color = "green";

  let currentPlayer = 1;
  let score = { 1: 0, 2: 0 };
  let firstSelection = null;
  let lockBoard = false;

  //to give numbers between 1-50 in pairs
  const numbers = [];
  for (let i = 0; i < 50; i++) {
    numbers.push(i, i);
  }

  const shuffledNumbers = numbers.sort(() => Math.random() - 0.5);

  for (let i = 0; i < 100; i++) {
    const hex = document.createElement("div");
    hex.classList.add("hex");
    hex.dataset.number = shuffledNumbers[i];
    hex.dataset.revealed = "false";

    const numberSpan = document.createElement("span");
    numberSpan.classList.add("number", "hidden");
    numberSpan.textContent = shuffledNumbers[i];
    numberSpan.style.display = "flex";
    numberSpan.style.justifyContent = "center";
    numberSpan.style.alignItems = "center";
    numberSpan.style.height = "100%";
    hex.appendChild(numberSpan);

    const row = Math.floor(i / 10);
    const col = i % 10;
    const hexWidth = 60;
    const hexHeight = 69;
    const offset = row % 2 === 0 ? 0 : hexWidth * 0.5;

    hex.style.left = `${col * hexWidth + offset}px`;
    hex.style.top = `${row * hexHeight * 0.75}px`;

    //to change the color when move the mouse
    hex.addEventListener("mouseover", () => hex.classList.add("hovered"));
    hex.addEventListener("mouseout", () => hex.classList.remove("hovered"));
    hex.addEventListener("click", () => handleClick(hex));

    hexGrid.appendChild(hex);
  }

  function handleClick(hex) {
    if (lockBoard || hex.dataset.revealed === "true") return;

    const numberSpan = hex.querySelector(".number");
    numberSpan.classList.remove("hidden");
    hex.dataset.revealed = "true";
    
    //Change color based on the current player
    if (currentPlayer === 1) {
      hex.style.backgroundColor = "green";
    } else {
      hex.style.backgroundColor = "red";
    }

    //desappear the color after 1 second
    setTimeout(() => {
      hex.style.backgroundColor = "";  
    }, 500);

    if (!firstSelection) {
      firstSelection = hex;
    } else {
      lockBoard = true;

      if (firstSelection === hex) {
        setTimeout(() => {
          numberSpan.classList.add("hidden");
          hex.dataset.revealed = "false";
          lockBoard = false;
        }, 500);
        return;
      }

      const firstNum = firstSelection.dataset.number;
      const secondNum = hex.dataset.number;

      if (firstNum === secondNum) {
        score[currentPlayer]++;
        updateScores();

        firstSelection.style.pointerEvents = "none";
        hex.style.pointerEvents = "none";

        firstSelection = null;
        lockBoard = false;
      } else {
        setTimeout(() => {
          firstSelection.querySelector(".number").classList.add("hidden");
          hex.querySelector(".number").classList.add("hidden");
          firstSelection.dataset.revealed = "false";
          hex.dataset.revealed = "false";

          currentPlayer = currentPlayer === 1 ? 2 : 1;
          updateTurn();

          firstSelection = null;
          lockBoard = false;
        }, 1000);
      }
    }
  }

  //function to give the score
  function updateScores() {
    player1Score.textContent = score[1];
    player2Score.textContent = score[2];
  }

  //function to change the color on the "turn" time
  function updateTurn() {
    const currentName = currentPlayer === 1 ? player1 : player2;
    playerTurn.textContent = `${currentName}'s Turn`;
    playerTurn.style.color = currentPlayer === 1 ? "green" : "red";
  }
});

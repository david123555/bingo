const board = document.getElementById("bingo-board");
const bingoMessage = document.getElementById("bingo-message");

function createBoard() {
  board.innerHTML = "";
  bingoMessage.textContent = "";

  for (let i = 0; i < 25; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;

    cell.addEventListener("click", () => {
      if (!cell.textContent) {
        const input = prompt("Digite algo para esse quadrado:");
        if (input) cell.textContent = input;
      } else {
        cell.classList.toggle("marked");
        checkBingo();
      }
    });

    board.appendChild(cell);
  }
}

function resetBoard() {
  createBoard();
}

function checkBingo() {
  const cells = document.querySelectorAll(".cell");
  const isMarked = i => cells[i].classList.contains("marked");

  const lines = [];

  for (let i = 0; i < 5; i++) lines.push([0,1,2,3,4].map(j => i*5 + j));
  for (let i = 0; i < 5; i++) lines.push([0,1,2,3,4].map(j => j*5 + i));
  lines.push([0,6,12,18,24]);
  lines.push([4,8,12,16,20]);

  for (const line of lines) {
    if (line.every(isMarked)) {
      bingoMessage.textContent = "🎉 BINGO!";
      return;
    }
  }

  bingoMessage.textContent = "";
}

createBoard();

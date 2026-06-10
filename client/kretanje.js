let playerX = 0;
let playerY = 0;

function drawPlayer() {
  drawSquare(playerX, playerY, "yellow");
}

function draw() {
  drawBoard();   
  drawPlayer();  
}
document.addEventListener("keydown", function(event) {

  if (event.key === "ArrowLeft") {
    if (playerX > 0) { 
      playerX--;
    }
  }

  if (event.key === "ArrowRight") {
    if (playerX < COLS - 1) { 
      playerX++; 
    }
  }

  if (event.key === "ArrowUp") {
    if (playerY > 0) {  
      playerY--;
    }
  }

  if (event.key === "ArrowDown") {
    if (playerY < ROWS - 1) { 
      playerY++; 
    }
  }

  draw();
});

draw();

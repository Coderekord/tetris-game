let playerX = 0;
let playerY = 0;
drawPlayer = () => {
    drawSquare(playerX, playerY, "yellow");
    drawSquare(playerX+1, playerY, "yellow");
    drawSquare(playerX, playerY+1, "yellow");
    drawSquare(playerX+1, playerY+1, "yellow");
}
draw = () =>{
    drawBoard();
    drawPlayer();
}
drop=()=>{
    if(playerY<ROWS-2){
        playerY++;
        console.log("Pada!");
    } else {
        playerY=0;
        playerX=Math.floor(Math.random()*(COLS-2));
    }
    draw();
}
document.addEventListener("keydown", (event)=>{
    if(event.key==="ArrowLeft"){
        if(playerX>0){
            playerX--;
        }
    }
    if(event.key==="ArrowRight"){
        if(playerX<COLS-2){
            playerX++;
        }
    }
    draw();
})
setInterval(drop, 1000);
draw();
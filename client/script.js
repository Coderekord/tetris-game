const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const COLS = 10;
const ROWS = 20;
const SQ = 30;
function drawSquare (x, y, color){
    ctx.fillStyle = color;
    ctx.fillRect(x*SQ, y*SQ, SQ, SQ);
    ctx.strokeStyle="white";
    ctx.strokeRect(x*SQ,y*SQ,SQ,SQ);
}
function drawBoard(){
    for(let r=0; r<ROWS; r++){
        for(let c=0; c<COLS; c++){
            drawSquare(c, r, 'black');
        }
    }
}
drawBoard();
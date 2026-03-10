let goal = [1,2,3,4,5,6,7,8,0];
let board = [...goal];
let moves = 0;

function drawBoard(){

const puzzle = document.getElementById("puzzle");
puzzle.innerHTML="";

board.forEach((num,index)=>{

const tile=document.createElement("div");

if(num===0){
tile.className="tile empty";
}else{
tile.className="tile";
tile.innerText=num;
tile.onclick=()=>moveTile(index);
}

puzzle.appendChild(tile);

});

document.getElementById("moves").innerText="Moves: "+moves;
}

function moveTile(index){

let emptyIndex=board.indexOf(0);

let validMoves=[
index-1,
index+1,
index-3,
index+3
];

if(validMoves.includes(emptyIndex)){

[board[index],board[emptyIndex]]=
[board[emptyIndex],board[index]];

moves++;

drawBoard();
checkWin();
}

}

function shuffle(){

for(let i=0;i<200;i++){

let rand=Math.floor(Math.random()*9);
moveTile(rand);

}

moves=0;
drawBoard();
}

function reset(){

board=[...goal];
moves=0;
drawBoard();

}

function checkWin(){

if(board.toString()===goal.toString()){

setTimeout(()=>{
alert("Puzzle Solved!");
},200);

}

}

drawBoard();
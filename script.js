const board = document.querySelector('.board');
const startbutton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const StartGameModal = document.querySelector('.start-game');
const gameOverModal = document.querySelector('.game-over');
const RestartButton = document.querySelector('.btn-restart');
const HighScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const timeElement = document.querySelector('#time');

setTimeout(() => {
    const introScreen = document.getElementById('intro-screen');
    if (introScreen) {
        introScreen.style.display = 'none';
        StartGameModal.style.display = 'flex';
    }
}, 3500);

const blockheight = 30;
const blockwidth = 30;

const row = Math.floor(board.clientHeight/blockheight);
const col = Math.floor(board.clientWidth/blockwidth);

let intervalId = null;
let timerintervalid = null;
let currentSpeed = 300;
let food = {x:Math.floor(Math.random()*row),y:Math.floor(Math.random()*col)};
let blocks = [];

let snake = [
    {
        x:1,y:3
    },
]

let direction = "right";
let Score = 0;
let Highscore = localStorage.getItem('highscore') || 0;
HighScoreElement.innerText  = Highscore;

let Time = `00:00`;



for(let i=0;i<row;i++)
{
    for(let j=0;j<col;j++)
    {
        let block = document.createElement('div');
        block.classList.add('block');

        board.appendChild(block);
        blocks[`${i}-${j}`] = block;
       // block.innerText = `hari`;
        block.style.fontSize = `10px`;
    }
}


function render()
{
    let head = null;
    blocks[`${food.x}-${food.y}`].classList.add('food');
    if(direction === "left")
    {
        head = {x : snake[0].x , y : snake[0].y-1}
    }
    else if(direction== "right")
    {
        head = {x : snake[0].x , y : snake[0].y+1}
    }
    else if(direction=="up")
    {
        head = {x : snake[0].x-1 , y : snake[0].y};
    }
    else if(direction == "down")
    {
        head = {x : snake[0].x+1 , y : snake[0].y};
    }
    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })
    if(head.x < 0 || head.x >= row || head.y < 0 || head.y >= col)
    {
        
        clearInterval(intervalId);

        modal.style.display = "flex"
        StartGameModal.style.display = "none";
        gameOverModal.style.display = "flex";

        return;
    }
    if(food.x ===head.x && food.y === head.y)
    {
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food = {x:Math.floor(Math.random()*row), y:Math.floor(Math.random()*col)};
        snake.unshift(head);

        Score+=10;
        scoreElement.innerText = Score; 

        if(Score > Highscore)
        {
            Highscore = Score
            localStorage.setItem('highscore',Highscore.toString());
            HighScoreElement.innerText = Highscore;
        }

        // Increase speed every 50 points
        if(Score % 50 === 0) {
            increaseSpeed();
        }
    }
    snake.unshift(head);
    snake.pop();
    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });


}

// intervalId = setInterval(()=>{
//     render();
// },400);


startbutton.addEventListener("click", ()=>{
    clearInterval(intervalId);
    modal.style.display = 'none';
    intervalId = setInterval(() =>{
        render()
    }, currentSpeed)
    timerintervalid = setInterval(()=>{
        let [minutes,seconds] = Time.split(":").map(Number);
        if(seconds == 59)
        {
            minutes+=1;
            seconds=0;
        }
        else
        {
            seconds+=1;
        }
        Time = `${minutes}:${seconds}`;
        timeElement.innerText = Time;
    },1000);
})

RestartButton.addEventListener("click",restartGame);

function restartGame()
{
    clearInterval(intervalId); 

    
    blocks[`${food.x}-${food.y}`].classList.remove('food');

    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    })

    Score=0;
    Time = `00:00`;
    scoreElement.innerText = Score;
    timeElement.innerText = Time;
    HighScoreElement.innerText = Highscore;
    modal.style.display = "none"
    snake = [{x:1,y:3}];
    direction = "right";

    food = {x:Math.floor(Math.random()*row),y:Math.floor(Math.random()*col)};
    currentSpeed = 300;
    intervalId = setInterval(() =>{
        render()
    }, currentSpeed);

}

function increaseSpeed() {
    if (currentSpeed > 100) {
        currentSpeed -= 20;
        clearInterval(intervalId);
        intervalId = setInterval(() => {
            render();
        }, currentSpeed);
    }
}

addEventListener("keydown",(e)=>{
    if(e.key === "ArrowLeft")
    {
        direction = "left";
    }
    else if(e.key === "ArrowRight")
    {
        direction = "right";
    }
    else if(e.key === "ArrowDown")
    {
        direction = "down";
    }
    else if(e.key === "ArrowUp")
    {
        direction = "up";
    }
});


let character = document.getElementById("character");
let characterBotton = parseInt(window.getComputedStyle(character).getPropertyValue
('bottom'));
let characterRight = parseInt(window.getComputedStyle(character).getPropertyValue
('right'));
let characterWidth = parseInt(window.getComputedStyle(character).getPropertyValue
('width'));
let ground = document.getElementById("ground");
let groundBotton = parseInt(window.getComputedStyle(ground).getPropertyValue
('bottom'));
let groundHeight = parseInt(window.getComputedStyle(ground).getPropertyValue
('height'));
let isJumping = false;
let upTime;
let downTime;
let displayScore = document.getElementById('score');
let score = 0;
let startBtn = document.getElementById('startBtn');
let jumpBtn = document.getElementById('jump');
jumpBtn.style.display = 'none';
function jump() {
  if(isJumping) return;
  upTime = setInterval(() => {
    if(characterBotton >= groundHeight + 250){
        clearInterval(upTime);
        downTime = setInterval(() => {
            if(characterBotton <= groundHeight + 10){
                clearInterval(downTime);
                isJumping = false;
            }
            characterBotton -= 10;
            character.style.bottom = characterBotton + 'px';
        }, 20)
    }
    characterBotton += 10;
    character.style.bottom = characterBotton + 'px';
    isJumping = true;
  }, 20);
}


function generateObstacle() {
    let obstacles = document.querySelector('.obstacles');
    let obstacle = document.createElement('div');
    obstacle.setAttribute('class', 'obstacle');
    obstacles.appendChild(obstacle);
    startBtn.style.display = 'none';
    jumpBtn.style.display = 'block';

    let randomTimeout = Math.floor(Math.random() * 1000) + 1000;

    let obstacleRight = -30;
    let obstacleBottom = 120;
    let obstacleWidth = 30;
    let obstacleHeight = Math.floor(Math.random() * 50) + 50;
    obstacle.style.backgroundColor = `rgb(${Math.floor(Math.random() * 255)}, ${
        Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)})` ;
    
    function moveObtacle() {
        obstacleRight += 5;
        obstacle.style.right = obstacleRight + 'px';
        obstacle.style.bottom = obstacleBottom + 'px';
        obstacle.style.width = obstacleWidth + 'px';
        obstacle.style.height = obstacleHeight + 'px';
        if(characterRight >= obstacleRight - characterWidth && characterRight <= obstacleRight + 
            obstacleWidth && characterBotton <= obstacleBottom + obstacleHeight
        ){
            alert('Game Over! Your score is: '+score);
            clearInterval(obstacleInterval);
            clearTimeout(obstacleTimeout);
            location.reload();
            
        }
    }
    function showScore() {
    score++;
    displayScore.innerText = score;

}

setInterval(showScore, 100);


    let obstacleInterval = setInterval(moveObtacle, 20);
    let obstacleTimeout = setTimeout(generateObstacle, randomTimeout);
}
// generateObstacle();
startBtn.addEventListener(
    'click',generateObstacle


);

function control(e) {
    if (e.key == 'ArrowUp' || e.key == ' ') {
        jump()
    }
}

document.addEventListener('keydown', control)
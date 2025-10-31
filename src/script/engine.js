const state = {
    view:{
        squares: document.querySelectorAll('.square'),
        enemy: document.querySelector('.enemy'),
        timeleft: document.querySelector('#time-left'),
        score: document.querySelector('#score'),

    },
    

    values: {
        timerId: null,
        countDownTimerId: setInterval(countDown, 1000),
        gameVelocity: 500,
        hitPosition: 0,
        result: 0,
        curretTime: 50,
    },

};

function countDown(){
    
    state.values.curretTime--;
    state.view.timeleft.textContent = state.values.curretTime;

    if(state.values.curretTime <= 0){
        clearInterval(state.values.countDownTimerId);
        clearInterval(state.values.timerId);
        alert("Game Over! Your final score is: " + state.values.result + " points!");
        playSoundEnd();
}
}

function playSoundInGame(){
    let audio = new Audio("../src/audio/audio-game.m4a");
    audio.volume = 0.2;
    audio.play();
}

function playSoundEnd(){
    let audio = new Audio("../src/audio/audio-end.wav");
    audio.play();
}

function randomSquare(){
    state.view.squares.forEach((square) => {
        square.classList.remove("enemy");
    });
    let randomNumber = Math.floor(Math.random() * 9);
    let randomSquare = state.view.squares[randomNumber];
    randomSquare.classList.add("enemy");
    state.values.hitPosition = randomSquare.id;
    
};

function moveEnemy(){
    state.values.timerId = setInterval(randomSquare, state.values.gameVelocity);
};

function addListenerHitbox(){

    state.view.squares.forEach((square) => {
        square.addEventListener('mousedown', () =>{
            if(square.id === state.values.hitPosition) {
                state.values.result++;

                state.view.score.textContent = state.values.result;
                
                state.values.hitPosition = null;

                playSoundInGame();
                
            }
        });
                
    });
};

function initialize(){
    moveEnemy();
    addListenerHitbox();
};

    initialize();





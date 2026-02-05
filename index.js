
const newGame = document.getElementById("button1")
const roll = document.getElementById("button2")
const hold = document.getElementById("button3")
const dice1 = document.getElementById("img1")
const dice2 = document.getElementById("img2")
const player1Score = document.getElementById("leftP2")
const player2Score = document.getElementById("rightP2")
const player1Current = document.getElementById("leftP5")
const player2Current = document.getElementById("rightP5")
const player1Win = document.getElementById("leftWin")
const player2Win = document.getElementById("rightWin")
const maxNum = 100
const left = document.getElementById("section1")
const right = document.getElementById("section2")
const title = document.getElementById("span3")
const player1 = {name:'player 1',score:0}
const player2 = {name:'player 2',score:0}
let player_now = player1
player1Score.innerText = player1.score
player2Score.innerText = player2.score
let sum = 0

left.classList = ('green')
right.classList = ('gray')
title.innerText = `The max score is: ${maxNum}`;
roll.addEventListener('click', () => {
    const imegs = ["images/dice-1.png","images/dice-2.png","images/dice-3.png","images/dice-4.png","images/dice-5.png","images/dice-6.png"]
    let img1 = Math.floor(Math.random() * 6) +1;
    let img2 = Math.floor(Math.random() * 6) +1;
    dice1.src = imegs[img1 - 1]
    dice2.src = imegs[img2 - 1]
    sum += img1 
    sum += img2
    console.log(player1)
    console.log(sum + player1.score)
    if(player_now == player1){
        if(img1 === img2){
            sum = 0
            player1Current.innerText = sum
            left.classList.remove('green')
            right.classList.remove('gray')
            right.classList = ('green')
            left.classList = ('gray')
            player_now = player2
            return
        }
        player1Current.innerText = sum
        if(sum + player1.score >= 100){
            player1Win.innerText = "is the winner!!!"
        }
    }
    else{
        if(img1 === img2){
            sum = 0
            player2Current.innerText = sum
            left.classList.remove('gray')
            right.classList.remove('green')
            right.classList = ('gray')
            left.classList = ('green')
            player_now = player1
            return

        }
        player2Current.innerText = sum
            if(sum + player1.score >= 100){
            player1Win.innerText = "is the winner!!!"
        }
    }
});

hold.addEventListener('click', () => {
    if(player_now == player1){
        player1.score += sum
        player1Score.innerText = player1.score
        left.classList.remove('green')
        right.classList.remove('gray')
        right.classList = ('green')
        left.classList = ('gray')
        player_now = player2
        
    }
    else if(player_now == player2){
        player2.score += sum
        player2Score.innerText = player2.score
        left.classList.remove('gray')
        right.classList.remove('green')
        right.classList = ('gray')
        left.classList = ('green')
        player_now = player1
        
    }
    player1Current.innerText = 0
    player2Current.innerText = 0
    sum = 0
});
newGame.addEventListener('click', () => {
    location.reload(); 
});


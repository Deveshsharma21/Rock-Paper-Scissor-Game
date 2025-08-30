const buttons = document.querySelectorAll('button');
const resultEl = document.querySelector('#result');
const playerScoreEl = document.querySelector('#player-score');
const computerScoreEl = document.querySelector('#computer-score');



let playerScore = 0;
let computerScore = 0;

buttons.forEach(button => {
    button.addEventListener('click', ()=>{
       const result = playRound(button.id, computerPlay());
       resultEl.textContent = result;
    })
});

function computerPlay(){
    const choices = ['rock', 'paper', 'scissor'];
    const randomChoice = Math.floor(Math.random()*choices.length);
    return choices[randomChoice];
};

function playRound(playerSelection, computerSelection){
       if(playerSelection===computerSelection){
        return "It's a tie";
       }else if(
        (playerSelection=='rock'&&computerSelection=='scissor')||
        (playerSelection=='scissor'&&computerSelection=='paper')||
        (playerSelection=='paper'&&computerSelection=='rock')
       ){
        playerScore++;
        playerScoreEl.textContent = playerScore;
        return 'you win! ' + playerSelection + ' beats ' + computerSelection;
       }else{
        computerScore++;
        computerScoreEl.textContent = computerScore;
        return 'you lose! ' + computerSelection + ' beats ' + playerSelection;
       }
};
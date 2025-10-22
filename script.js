let round=1;
let playerscore=0;
let computerscore=0;
const totround=5;
function play(playerchoice){
    if(round>totround) return;
    const choice=["Rock","Paper","Scissor"];
    const computerchoice=choice[Math.floor(Math.random() * 3)];
    let result="";
    if(playerchoice === computerchoice){
        result="Draw the Round";
    }
    else if((playerchoice === "Rock" && computerchoice === "Paper") ||
    (playerchoice==="Paper"&& computerchoice==="Scissor") ||
    (playerchoice==="Scissor"&&computerchoice==="Rock")){
        result="You win this round";
        playerscore++;
    }
    else{
        result="Computer Win this round";
        computerscore++;
    }
    document.getElementById("result").textContent=`You Choose ${playerchoice}, Computer Choose ${computerchoice}. ${result}`;
    document.getElementById("score").textContent=`Player : ${playerscore} | Computer : ${computerscore}`;
    document.getElementById("round").textContent=`Round: ${round} / ${totround}`;
    if (round === totround) {
        setTimeout(() => {
            if (playerscore > computerscore) {
                alert("You Won the Match!");
            } else if (playerscore < computerscore) {
                alert("Computer Won the Match!");
            } else {
                alert("Draw the Match!");
            }
        }, 300);
    }

    round++;
}
function reset(){
    playerscore=0;
    computerscore=0;
    round=1;
    document.getElementById("result").textContent="";
    document.getElementById("score").textContent="Player : 0 | Computer : 0";
    document.getElementById("round").textContent = `Round : 1 / ${totround}`;

}
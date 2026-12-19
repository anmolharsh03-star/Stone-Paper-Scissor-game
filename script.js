
let userscore=0;
let compscore=0;


const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");




const genCompChoice=()=>{const options=["rock","paper","scissor"];
    const randidx=Math.floor(Math.random()*3);
    return options[randidx];
}


const drawGame=()=>{console.log("game was draw.");
    msg.innerText="Game was drawn.Play again";
    msg.style.backgroundColor="#081b31";
};

const showWinner=(userWin,compchoice,userchoice)=>{if(userWin){
    userscore++;
userScorePara.innerText=userscore;
    console.log("you win!");
    msg.innerText=`You win! Your${userchoice} beats ${compchoice}`;
    msg.style.backgroundColor="green";
}
else{console.log("you lose");
    compscore++;
    compScorePara.innerText=compscore;
    msg.innerText=`You lose!${compchoice}  beats your ${userchoice}`;
    msg.style.backgroundColor="red";
}}

const playgame=(userchoice)=>{console.log("userchoice=",userchoice);
    const compchoice=genCompChoice();
    console.log("compchoice=",compchoice);

    if(userchoice===compchoice){drawGame();}
    else{
        let userWin=true;
        if(userchoice==="rock"){userWin=compchoice==="paper"?false:true;}
        else if(userchoice==="paper"){userWin=compchoice==="scissors"?false:true;}
        else{userWin=compchoice==="rock"?false:true;}
        showWinner(userWin,userchoice,compchoice);
    }


};

choices.forEach((choice)=>{console.log(choice);choice.addEventListener("click",()=>{const userchoice=choice.getAttribute("id");playgame(userchoice);console.log("choice was clicked",userchoice);})});




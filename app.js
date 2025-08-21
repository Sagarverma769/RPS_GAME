
let Userscore=0;
let CompScore=0;


const choices=document.querySelectorAll(".choice");
const msgs=document.querySelector("#msg");
const userscorePara=document.querySelector("#user-score");
const compscorePara=document.querySelector("#comp-score")


const gencompchoice=()=>{
    const options=["rock","paper","sciccors"];
    const randIdx= Math.floor(Math.random()*3);
    return options[randIdx];
}


const drawgame=()=>{
    msgs.innerText="Game was draw.Play Again";
    msgs.style.backgroundColor="#081b31";
}


const showwinner=(userwin,userchoice,compchoice)=>{   
    if(userwin){
            Userscore++;
            userscorePara.innerText=Userscore;
            msgs.innerText=`You win!!,Becuase Your ${userchoice} beats ${compchoice}`;
            msg.style.backgroundColor="Green";
    }else{
            CompScore++;
            compscorePara.innerText=CompScore;
            msgs.innerText=`You Lost!!,Becuase ${compchoice} beats Your ${userchoice}`;
            msg.style.backgroundColor="Red";
    }
}
const playGame=(userchoice)=>{
    console.log(userchoice);
    const compchoice=gencompchoice();
    console.log(compchoice);
    if(userchoice===compchoice){
        drawgame();
    }else{
        let userwin=true;
        if(userchoice === "rock"){
            userwin=compchoice==="paper"? false : true;
        }else if(userchoice==="paper"){
            userwin=compchoice==="scissors"?false:true;
        }else{
            userwin=compchoice==="rock"?false:true;
        }
        showwinner(userwin,userchoice,compchoice);
    }
}


choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
         const userchoice=choice.getAttribute("id")
        playGame(userchoice);
    })
})
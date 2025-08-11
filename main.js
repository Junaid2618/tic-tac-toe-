let gamebtns = document.querySelectorAll(".gamebtn")
let msgContainers = document.querySelector(".msgContainer")
let msg = document.querySelector("#msg")
let newbtn = document.querySelector("#new-btn")
let resetbtn = document.querySelector("#reset-btn")
let hide = document.querySelector(".hide")




const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]


const resetbtns= () => {
let turnO = true;
enabelBoxes();
msgContainers.classList.add("hide");
}




let turnO = true;

gamebtns.forEach((gamebtn)=>{

    gamebtn.addEventListener("click" , () => {
        console.log("box was clicked")
if(turnO){
    gamebtn.innerText = "O";
    turnO = false;
}else{
    gamebtn.innerText = "X";
    turnO = true;

}
gamebtn.disabled = true;

checkWinner()



    });
});


const disabelBoxes = () => {
    for ( let gamebtn of gamebtns){
        gamebtn.disabled = true;
    }
}




const enabelBoxes = () => {
    for ( let gamebtn of gamebtns){
        gamebtn.disabled = false;
        gamebtn.innerText = "";
    }
}


const showWinner = (winner) =>{
    msg.innerText = `Congratulation, Winner is ${winner}`;
    
    msgContainers.classList.remove("hide");
    disabelBoxes();
};

const checkWinner = () => {




    for ( let pattern of winPatterns){
        let pos1Val = gamebtns[pattern[0]].innerText;
        let pos2Val = gamebtns[pattern[1]].innerText;
        let pos3Val = gamebtns[pattern[2]].innerText;

        if (pos1Val !="" && pos2Val != ""  && pos3Val !=""){
          if (pos1Val === pos2Val && pos2Val === pos3Val){
           console.log("winner" , pos1Val)
            showWinner(pos1Val);
          }
        }

    }
};


newbtn.addEventListener("click", resetbtns)
resetbtn.addEventListener("click" , resetbtns)
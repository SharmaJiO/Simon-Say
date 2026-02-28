let gameSeq =[];
let userSeq = [];
let started = false;
let level =0;

let btn = ["red","yel" , "green" , "purple"]

let h2 = document.querySelector("h2")

document.addEventListener("keypress",function(){
    if(started === false){
 started = true;
 levelup();
    }
})

function btnflash(btn){
 btn.classList.add("flash");
 setTimeout(function(){
    btn.classList.remove("flash")
 },250)
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
       btn.classList.remove("userflash")
    },250)
   }

function levelup(){
    userSeq=[];
level++;
h2.innerText= `level ${level}`;
let randIndex = Math.floor(Math.random()*4);
let randColor = btn[randIndex];
let randbtn = document.querySelector(`.${randColor}`)
gameSeq.push(randColor);
console.log(gameSeq)
btnflash(randbtn);
}

function checkAns(idx){
if(userSeq[idx]===gameSeq[idx]){
if(userSeq.length === gameSeq.length){
    setTimeout(levelup,1000);
}
}else{
    h2.innerHTML= `Game over ! Your Score Was <b>${level}</b> <br> Press any key start`;
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
    },150)
    reset();
}
}

let Allbtns = document.query+SelectorAll(".btn")
for(btns of Allbtns){
    btns.addEventListener("click",btnPress);
}


function btnPress(){
    let btn = this;
    userflash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

 function reset(){
started = false ; 
gameSeq = [];
userSeq = [];
level = 0;
}
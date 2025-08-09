// let gameSeq=[];
// let userSeq=[];
// let btns=["yellow","red","purple","green"]
// let started= false;
// let level=0;
// let h2=document.querySelector("h2");
// document.addEventListener("keypress",function() {
//     if(started==false){
//         console.log("game is started");
//         started=true;

//         levelUp();
//     }
// });



// function gameFlash(btn) {
//     btn.classList.add("flash");
//     setTimeout(function () {
//         btn.classList.remove("flash")
//     },300);
// }

// function userFlash(btn) {
//     btn.classList.add("userflash");
//     setTimeout(function () {
//         btn.classList.remove("userflash")
//     },300);
// }


// function levelUp(){
//     userSeq=[];
//     level++;
//     h2.innerText=`Level ${level}`;

//     let randIdx=Math.floor(Math.random()*3);
//     let randColor=btns[randIdx];
//     let randBtn=document.querySelector(`.${randColor}`);
//     gameSeq.push(randColor);
//     console.log(gameSeq)
//     gameFlash(randBtn);
// }

// function checkAns(idx){
//     //console.log("curr level:" level);

//     //let idx=level-1;
//     if(userSeq[idx]===gameSeq[idx]) {
//         if(userSeq.length===gameSeq.length){
//             setTimeout(levelUp,1000);
//         }
//         //console.log("same value");
//     }else{
//         h2.innerHTML=`game over!!! your score was <b>${level}</b> <br> press any key to start`;
//         document.querySelector("body").style.vackgroundColor="red";
//         setTimeout()
//         reset(function() {
//         document.querySelector("body").style.backgroundColor="white";
//         }, 150);
//     }
// }

// function btnPress(){
//     console.log(this);
//     let btn=this;
//     console.log("this");
//     userFlash(btn);

//     userColor=btn.getAttribute("id");
//     userSeq.push(userColor);
//     console.log(userColor);

//     checkAns(userSeq.length-1);
// }

// let allBtns= document.querySelectorAll(".btn");
// for(btn of allBtns) {
//     btn.addEventListener("click",btnPress);
// }

// function reset() {
//     started = false;
//     gameSeq=[];
//     userSeq=[];
//     level=0;
// }

let gameSeq = [];
let userSeq = [];
let btns = ["yellow", "red", "purple", "green"];
let started = false;
let level = 0;

let h2 = document.querySelector("h2");

// Start game on keypress
document.addEventListener("keypress", function () {
    if (started === false) {
        console.log("Game started");
        started = true;
        levelUp();
    }
});

// Game button flash animation
function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 300);
}

// User button flash animation
function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 300);
}

// Level up function
function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4); // should be 4, not 3
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

// Check answer
function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game over!!! Your score was <b>${level}</b> <br>Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";

        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);

        reset();
    }
}

// Button press handler
function btnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(userColor);

    checkAns(userSeq.length - 1);
}

// Attach event listeners to all buttons
let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

// Reset game
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

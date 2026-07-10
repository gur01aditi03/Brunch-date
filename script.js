// ===============================
// MERE MITHE BRUNCH DATE WEBSITE ❤️
// JavaScript Magic
// ===============================
alert("JavaScript is working ❤️");


// Current page tracker

let currentPage = 1;


// Total number of pages

const totalPages = 8;



// Select all pages

const pages = document.querySelectorAll(".page");



// Select buttons that move forward

const nextButtons = document.querySelectorAll(".next-btn");



// ===============================
// PAGE TRANSITIONS
// ===============================


function showPage(pageNumber) {


    pages.forEach(page => {

        page.classList.remove("active");

    });


    const newPage = document.getElementById(
        "page" + pageNumber
    );


    if(newPage){

        newPage.classList.add("active");

    }


}



// Move to next page

function nextPage(){


    if(currentPage < totalPages){


        currentPage++;


        showPage(currentPage);


        createHearts();



    }


}




// Add click events to buttons

nextButtons.forEach(button => {


    button.addEventListener(
        "click",
        nextPage
    );


});




// ===============================
// LOADING PROGRESS ANIMATION
// ===============================


setTimeout(()=>{


const loadingText =
document.getElementById("loadingText");


if(loadingText){

loadingText.innerHTML =
"Checking boyfriend quality... ❤️";

}


},1500);



setTimeout(()=>{


const loadingText =
document.getElementById("loadingText");


if(loadingText){

loadingText.innerHTML =
"Result: Absolutely adorable 🥹❤️";

}


},3000);




// ===============================
// FLOATING HEARTS
// ===============================


function createHearts(){


for(let i = 0; i < 15; i++){


let heart =
document.createElement("div");


heart.innerHTML =
["❤️","💖","💕","🌸","✨"]
[Math.floor(Math.random()*5)];



heart.style.position =
"fixed";


heart.style.left =
Math.random()*100 + "vw";



heart.style.bottom =
"-20px";



heart.style.fontSize =
(15 + Math.random()*25)
+"px";



heart.style.animation =
"floatHeart 5s linear";



heart.style.zIndex =
"999";



document.body.appendChild(heart);



setTimeout(()=>{


heart.remove();


},5000);



}



}




// Create some hearts when website opens

createHearts();





// ===============================
// NO BUTTON RUNNING AWAY 😂
// ===============================


const noButton =
document.getElementById("noBtn");


const yesButton =
document.getElementById("yesBtn");




if(noButton){



noButton.addEventListener(
"mouseover",
()=>{


let x =
Math.random()*250-125;


let y =
Math.random()*200-100;



noButton.style.transform =
`translate(${x}px, ${y}px)`;



noButton.innerHTML =
[
"Nice try 😂",
"Try again 🙈",
"Nope 🤭",
"Wrong button ❤️"
]
[Math.floor(Math.random()*4)];



}

);



}






// ===============================
// YES BUTTON CELEBRATION 🎉
// ===============================


if(yesButton){


yesButton.addEventListener(
"click",
()=>{


currentPage = 8;


showPage(8);



celebrate();



}

);


}






function celebrate(){



// Create lots of hearts/confetti


for(let i=0;i<80;i++){


let celebration =
document.createElement("div");



celebration.innerHTML =
[
"❤️",
"💖",
"💕",
"🌸",
"✨",
"🎉"
]
[Math.floor(Math.random()*6)];



celebration.style.position =
"fixed";


celebration.style.left =
Math.random()*100+"vw";



celebration.style.top =
Math.random()*100+"vh";



celebration.style.fontSize =
(20+Math.random()*30)+"px";



celebration.style.zIndex =
"9999";



celebration.style.animation =
"floatHeart 3s linear";



document.body.appendChild(
celebration
);



setTimeout(()=>{

celebration.remove();

},3000);



}



}




// ===============================
// SMOOTH START EFFECT
// ===============================


window.onload = ()=>{


setTimeout(()=>{

createHearts();

},1000);



};
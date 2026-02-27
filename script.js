let paragraph = document.querySelector("p");
let span = document.querySelector("span");
let button = document.querySelector(".button");
button.addEventListener("click", async function(){
    let response = await fetch("https://api.adviceslip.com/advice");
    let data = await response.json();
    span.innerHTML = `#${data.slip.id}`;
    paragraph.innerHTML = data.slip.advice;
})
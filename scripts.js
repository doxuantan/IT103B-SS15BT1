let themeBackGround = document.getElementById("theme")
console.log(themeBackGround);

let btn = document.getElementById("btn-changeColor")
console.log(btn);

btn.addEventListener("click", ()=>{
    themeBackGround.classList.toggle("btn-color")
})
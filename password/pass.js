let characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let passwordEl1=document.getElementById("password-el1")
let passwordEl2=document.getElementById("password-el2")
function firstpass(){
    let password1=""
    for(let i=0;i<=14;i++){
        let randomchar=Math.floor(Math.random()*characters.length)
        password1+=characters[randomchar]
    }
    passwordEl1.textContent=password1
}
function secondpass(){
    let password2=""
    for(let i=0;i<=14;i++){
        let randomchar=Math.floor(Math.random()*characters.length)
        password2+=characters[randomchar]
    }
    passwordEl2.textContent=password2
}
function create(){
    firstpass()
    secondpass()
}

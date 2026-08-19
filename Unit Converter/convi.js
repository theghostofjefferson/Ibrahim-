const btnEl=document.getElementById("btn-el")
const inputEl=document.getElementById("input-el")
const lengthEl=document.getElementById("length-el")
const volumeEl=document.getElementById("volume-el")
const massEl=document.getElementById("mass-el")


function renderlength(){
    let value=Number(inputEl.value)
    let lengthm=(value*3.281).toFixed(3)
    let lengthf=(value*0.3048).toFixed(3)
    lengthEl.textContent=`${value} meters = ${lengthm} feet | ${value} feet = ${lengthf} meters`
}

function rendervolume(){
    let value=Number(inputEl.value)
    let volumel=(value*0.264).toFixed(3)
    let volumeg=(value*3.7854).toFixed(3)
    volumeEl.textContent=`${value} Litre = ${volumel} gallons | ${value} gallons = ${volumeg} Litres`
}

function rendermass(){
    let value=Number(inputEl.value)
    let massk=(value*2.204).toFixed(3)
    let massp=(value*0.4536).toFixed(3)
    massEl.textContent=`${value} Kilograms = ${massk} pounds | ${value} pounds = ${massp} kilograms`
}

btnEl.addEventListener("click",function(){
    renderlength()
    rendervolume()
    rendermass()
})
let player={
    name:"Ibra",
    chips:5000
} 
let sum=0
let cards=[]
let hasBlackjack=false
let isAlive=false
let message=""
let messageEl=document.getElementById("message-el")
let sumEl=document.getElementById("sum-el")
let cardEl=document.querySelector("#card-el")
let playerEl=document.getElementById("player-el")
playerEl.textContent=player.name+": ₹"+player.chips

function getRandomCard(){
    rannum=Math.floor(Math.random()*14)
     if(rannum>10){
        return 10
     }
    else if(rannum===1){
        return 11
    }else{
        return rannum
    } 
}


function startGame(){
    isAlive=true
    let firstCard=getRandomCard()
    let secondCard=getRandomCard()
    cards=[firstCard,secondCard]
    sum=firstCard+secondCard
    renderGame()
}
function renderGame(){
    cardEl.textContent="Cards: "
    for(let i=0;i<cards.length;i++){
        cardEl.textContent+=cards[i]+"  "
    }
    sumEl.textContent="Sum: "+sum
    if(sum<=20){
    message="do you want to draw a new card"
    }
    else if(sum===21){
        hasBlackjack=true
        message="Congrats!! you have got a Blackjack"
    }
    else{
        isAlive=false
        message="tough luck :/ you are out of the game"
    }
    messageEl.textContent=message
}
function newCard(){
    if(isAlive&&hasBlackjack===false){
        let card=getRandomCard()
        sum+=card
        cards.push(card)
        console.log(cards)
        renderGame()
    }
}
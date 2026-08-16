let s1count=document.getElementById("s1-count")
let s2count=document.getElementById("s2-count")
let count1=0
let count2=0
let count1str=""
let count2str=""
function s1incbyone(){
    count1+=1
    s1count.innerText=count1
}
function s1incbytwo(){
    count1+=2
    s1count.innerText=count1
}
function s1incbythree(){
    count1+=3
    s1count.innerText=count1
}
function s2incbyone(){
    count2+=1
    s2count.innerText=count2
}
function s2incbytwo(){
    count2+=2
    s2count.innerText=count2
}
function s2incbythree(){
    count2+=3
    s2count.innerText=count2
}
function save2(){
    count2str= count2 
    s2count.textContent=0
    count2=0
    console.log(count2)
}
function save1(){
    count1str= count1 
    s1count.textContent=0
    count1=0
    console.log(count1)
}
function reset()
{
    count1=0
    count2=0
    s1count.textContent=0;
    s2count.textContent=0;    
}

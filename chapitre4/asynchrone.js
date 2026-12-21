/* console.log("1. Premier Bonjour")
const minute = document.querySelector("#minute")
const seconde = document.querySelector("#seconde")
let compteurS=0
let compteurM=0

const idIt = setInterval(()=>{
    compteurS++
//    document.querySelector("#chrono").innerHTML=compteur
    if(compteurS==60){
        compteurM++
        compteurS=0
        minute.innerHTML=compteurM
    }
    seconde.innerHTML=compteurS

    if(compteurM==2)clearInterval(idIt)
},1000)

console.log("3. Troieme Bonjour") */
let intervalId = null;
let compteur = 0
const nchrone = document.querySelector("#nchrone")
const demarrer = document.querySelector("#demarrer")
const pause = document.querySelector("#pause")
const reinitialiser = document.querySelector("#reinitialiser")
demarrer.addEventListener("click",()=>{
    if(intervalId!==null)return;
    intervalId = setInterval(()=>{
        compteur++
        nchrone.innerHTML=compteur
    },1000)
})
function ps(){
    ()=>{
    clearInterval(intervalId)
    intervalId=null
}
}
pause.addEventListener("click",ps)


reinitialiser.addEventListener("click",()=>{
    ps()
    compteur=0
    nchrone.innerHTML=compteur
})
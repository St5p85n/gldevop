import { tableContent } from "./module.js"
const btAdd = document.querySelector("#btAdd")
console.log(btAdd.dataset.nom)
const EMAIL_KEY = "email_gl2"
btAdd.addEventListener("click",(event)=>{

    event.preventDefault()
    const donnees = getDataFromLocalStorage()
    const e = {
        id:donnees.length+1,
        email:document.querySelector("#email").value
    }
    donnees.push(e)
    saveInLocalStorage(donnees)
    loadData()
})


const saveInLocalStorage = (data)=>{
    localStorage.setItem(EMAIL_KEY,JSON.stringify(data))
}
const getDataFromLocalStorage = ()=>{
   return localStorage.getItem(EMAIL_KEY)? JSON.parse(localStorage.getItem(EMAIL_KEY)):[]
}

const loadData = ()=>{
    const tableEmail = document.querySelector("#tableEmail")
    const data = getDataFromLocalStorage();
    tableEmail.innerHTML=""
    data.forEach(e => {
        tableEmail.innerHTML +=tableContent(e,e.id)
    });
}


loadData()
//const btDel = document.querySelector(".btDel")
const btDel = document.querySelector("#tableEmail")

btDel.addEventListener("click",(event)=>{
    const btD = event.target.closest("button[data-idd]")
    if(!btD)return
    const id = Number(btD.dataset.idd)
    const data = getDataFromLocalStorage()
    
    saveInLocalStorage(data.filter(e=>e.id!=id))
    loadData()
})
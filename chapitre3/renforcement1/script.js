const btAddProd = document.querySelector("#btAddProd")
const MY_KEY = "tresor_gl2"
btAddProd.addEventListener("click",(event)=>{
    event.preventDefault();
    const formProd = document.querySelector("#formProd")
    const {designation,prix,qte,idp} = Object.fromEntries(new FormData(formProd))
    if(idp){
        const data = readData();
        for(let i=0;i<data.length;i++){
            if(data[i].id==idp){
                data[i].designation=designation
                break;
            }
        }
        saveData(data)
    }else{
  const data  = readData()
    const produit = {
        designation:designation,
        prix:prix,
        qte:qte,
        id:data.length+1
    }
    data.push(produit)
    saveData(data)
    formProd.reset()    }
     
    printAllData()
})

const saveData =(data)=>{
    localStorage.setItem(MY_KEY,JSON.stringify(data))
}
const readData = ()=>{
  return  localStorage.getItem(MY_KEY) ?JSON.parse(localStorage.getItem(MY_KEY)): []
}
const printAllData = ()=>{
    const listesP = document.querySelector("#listesP")
    const data = readData()
    listesP.innerHTML=""
    data.forEach(e => {
        listesP.innerHTML+=`
            <tr>
                <td>${e.id}</td>
                <td>${e.designation}</td>
                <td>${e.prix}</td>
                <td>${e.qte}</td>
                <td>
                    <button class="btn btn-danger btn-sm" data-idsup="${e.id}">supprimer</button>
                    <button class="btn btn-warning btn-sm" data-idedit="${e.id}">editer</button>

                    </td>
            </tr>
        
        `
    });
}

const tableauProduit = document.querySelector("#tableauProduit")
tableauProduit.addEventListener("click",(event)=>{
    const btS = event.target.closest("button[data-idsup]")
    const btE = event.target.closest("button[data-idedit]")

    if(btS==null && btE==null)return

    if(btS!=null){
        const idS = Number(btS.dataset.idsup)
        const data = readData();
        saveData(data.filter(p=>p.id!=idS))
    }else{
        const idE =Number(btE.dataset.idedit)
        const prod = findProductById(idE)
        document.querySelector("#designation").value = prod.designation
        document.querySelector("#prix").value = prod.prix
        document.querySelector("#qte").value = prod.qte
        document.querySelector("#idp").value = prod.id

    }
   
    printAllData()
})

const findProductById = (id)=>{
    const data = readData();
    return data.find(p=>p.id==id)
}
printAllData()
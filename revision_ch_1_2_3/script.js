import { getAllMangas,saveManga,reload,deleteMangaById,getMangaById,mangaFiltre } from "./mod.js";
const savem = document.querySelector("#savem")

savem.addEventListener("click",(event)=>{
    const formM = document.querySelector("#formM")
    const {nom,boffice,categorie,idm} = Object.fromEntries(new FormData(formM))
    event.preventDefault()
    const tmangas = getAllMangas()

    if(idm){
         tmangas.forEach(mgn => {
                if(mgn.id==idm){
                    mgn.nom=nom
                    mgn.boffice=boffice
                    mgn.categorie=categorie
                }
         });

    }else{
        const manga = {
            id:tmangas.length+1,
            nom:nom,
            boffice:boffice,
            categorie:categorie
        }
        tmangas.push(manga)
       }
    saveManga(tmangas)
    reload()
    formM.reset()
})

const tableManga = document.querySelector("#tableManga")
tableManga.addEventListener("click",(event)=>{
    event.preventDefault()
    const bts = event.target.closest("button[data-idsup]")
    const btupdate = event.target.closest("button[data-idupdate]")
    if(bts===null && btupdate==null)return
    if(bts!=null){
        const idS = bts.dataset.idsup
        deleteMangaById(idS)
    }else{
        const idupdate = Number(btupdate.dataset.idupdate)
        console.log(idupdate)
        const manga = getMangaById(idupdate)
        document.querySelector("#nom").value = manga.nom
        document.querySelector("#boffice").value = manga.boffice
        document.querySelector("#categorie").value = manga.categorie
        document.querySelector("#idm").value = manga.id

    }
    reload()
    
})
const rechercher = document.querySelector("#rechercher")
rechercher.addEventListener("input",()=>{
    const mangas = getAllMangas()
    
    mangaFiltre(mangas.filter(m => m.nom.includes(rechercher.value)))
})
reload()
/*
 <tr>
                    <th scope="row">2</th>
                    <td>Jacob</td>
                    <td>Thornton</td>
                    <td>@fat</td>
                    <td><button class="btn btn-danger btn-sm">sup</button></td>
</tr>

*/
const ACCESS_KEY = "sen-mangas"
const getAllMangas = ()=>{
    return localStorage.getItem(ACCESS_KEY)? JSON.parse(localStorage.getItem(ACCESS_KEY)) : []
}
const saveManga = (mangas)=>{
    localStorage.setItem(ACCESS_KEY,JSON.stringify(mangas))
}
const newLineManga = (manga)=>{
    return `
         <tr>
                    <th scope="row">${manga.id}</th>
                    <td>${manga.nom}</td>
                    <td>${manga.boffice}</td>
                    <td>${manga.categorie}</td>
                    <td>
                    <button class="btn btn-danger btn-sm" data-idsup="${manga.id}">sup</button>
                    <button class="btn btn-warning btn-sm" data-idupdate="${manga.id}">editer</button>

                    </td>
        </tr>
    `
}
const reload = ()=> {
    const mangatbody = document.querySelector("#mangatbody")
    const mangas = getAllMangas()
    mangatbody.innerHTML= mangas.map(newLineManga).join("")
}
const mangaFiltre = (mangaFiltrer)=> {
    const mangatbody = document.querySelector("#mangatbody")
    mangatbody.innerHTML= mangaFiltrer.map(newLineManga).join("")
}
const deleteMangaById =  (id)=>{
    const mangas = getAllMangas()
    saveManga(mangas.filter(m => m.id!=id))
}
const getMangaById = (id)=>{
    const mangas = getAllMangas()
    return mangas.find(m => m.id===id)
}
export {getAllMangas,saveManga,newLineManga,reload,deleteMangaById,getMangaById,mangaFiltre}
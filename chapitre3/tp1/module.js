const tableContent = (e,index)=>{
    return `
            <tr>
                <td>${e.id}</td>
                <td>${e.email}</td>
                <td>
                    <button type="button"  data-idd="${index}"  class="btn btn-danger btn-sm">Ajouter</button>
                </td>
            </tr>
            `
}
export {tableContent}
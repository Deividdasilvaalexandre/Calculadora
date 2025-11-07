
let res = document.getElementById(`res`)
function calcularFinanciamento(juros, meses, prestacao){
    return(
        prestacao * ((1 - (1+juros) ** (-meses)) / juros)
    )
}

function principal(){
    let meses = Number(document.getElementById(`meses`).value)
    let juros = Number(document.getElementById(`juros`).value)
    let prestacao = Number(document.getElementById(`prestacao`).value)
    
    let val = prestacao * ((1 - (1+juros) ** (-meses)) / juros)
    

    console.log(`O valor obtido ao final será: ${val.toFixed(2)}`)
    res.innerHTML += `O valor obtido ao final será: ${val.toFixed(2)}`
    
}

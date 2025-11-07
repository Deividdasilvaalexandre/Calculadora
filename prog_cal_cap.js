
let res = document.getElementById(`res`)

function calcularCapital(juros, meses, capital){
    return(
        (1 + juros) ** meses * capital
)
}

function principal(){
    let meses = Number(document.getElementById(`meses`).value)
    let juros = Number(document.getElementById(`juros`).value)
    let capital = Number(document.getElementById(`capital`).value)

    let val = (1 + juros) ** meses * capital

    console.log(`O valor obtido ao final será: ${val.toFixed(2)}`)
    res.innerHTML += `O valor obtido ao final será: ${val.toFixed(2)}`
}

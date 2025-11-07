
let res = document.getElementById(`res`)
function calcularValores(juros, meses, deposito){
    return(
        (1+juros) * (((1+juros) ** meses - 1) / juros) * deposito
    )
}

function principal(){
   let meses = Number(document.getElementById(`meses`).value)
   let juros = Number(document.getElementById(`juros`).value)
   let deposito = Number(document.getElementById(`deposito`).value)

    
    let val = (1+juros) * (((1+juros) ** meses - 1) / juros) * deposito

    console.log(`O valor que será obtido ao final será: ${val.toFixed(2)}`)
    res.innerHTML += `O valor que será obtido ao final será: ${val.toFixed(2)}`
}

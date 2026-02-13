async function duplicarNumero(n){
await new Promise(r=>setTimeout(r,2000));
return n*2;
}

async function probarAsync(){
const resultado=document.getElementById("resultadoAsync");
resultado.textContent="⏳ Calculando...";

const numero=Number(document.getElementById("numeroInput").value);
const r=await duplicarNumero(numero);

resultado.textContent="✅ Resultado: "+r;
}

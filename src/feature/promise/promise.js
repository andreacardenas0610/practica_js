function validarVocal(cadena){
return new Promise((res,rej)=>{
const l=cadena.slice(-1);
"aeiouAEIOU".includes(l)?res(l):rej("No termina en vocal");
});
}

function probarVocal(){
const input=document.getElementById("vocalInput").value;
const resultado=document.getElementById("resultadoVocal");

validarVocal(input)
.then(v=>resultado.textContent="✅ Vocal: "+v)
.catch(e=>resultado.textContent="❌ "+e);
}

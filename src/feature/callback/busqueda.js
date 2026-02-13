const baseDatos1=['Canada','EUA','Mexico','Ecuador','Brazil','Argentina','Uruguay'];
const baseDatos2=['Japón','Irán','Corea del Sur','Alemania','Croacia','España','Inglaterra'];

function buscarPais(){
const pais=document.getElementById("paisInput").value.trim();
const resultado=document.getElementById("resultadoPais");

if(baseDatos1.includes(pais) || baseDatos2.includes(pais)){
resultado.textContent="✅ País encontrado";
}else{
resultado.textContent="❌ País no encontrado";
}
}

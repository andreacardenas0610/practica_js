let datos = JSON.parse(localStorage.getItem("datos")) || [];
const tabla = document.getElementById("tabla");
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", e=>{
e.preventDefault();

const id = document.getElementById("id").value;
const nombre = document.getElementById("nombre").value.trim();
const documento = document.getElementById("documento").value.trim();
const correo = document.getElementById("correo").value.trim();

if(datos.some(d=>d.correo===correo && d.id!=id) ||
   datos.some(d=>d.documento===documento && d.id!=id)){
    alert("Correo o documento repetido");
    return;
}

if(id===""){
    datos.push({id:Date.now(),nombre,documento,correo});
}else{
    datos = datos.map(d=>d.id==id?{id:d.id,nombre,documento,correo}:d);
}

localStorage.setItem("datos",JSON.stringify(datos));
formulario.reset();
document.getElementById("id").value="";
mostrarDatos();
});

function mostrarDatos(){
tabla.innerHTML="";
datos.forEach(d=>{
tabla.innerHTML+=`
<tr>
<td>${d.correo}</td>
<td>${d.nombre}</td>
<td>${d.documento}</td>
<td>
<button class="btn btn-sm btn-warning" onclick="editar(${d.id})">✏️</button>
<button class="btn btn-sm btn-danger" onclick="eliminar(${d.id})">🗑️</button>
</td>
</tr>`;
});
}

function editar(id){
const d=datos.find(x=>x.id===id);
document.getElementById("id").value=d.id;
document.getElementById("nombre").value=d.nombre;
document.getElementById("documento").value=d.documento;
document.getElementById("correo").value=d.correo;
}

function eliminar(id){
if(confirm("Eliminar?")){
datos=datos.filter(d=>d.id!==id);
localStorage.setItem("datos",JSON.stringify(datos));
mostrarDatos();
}
}

function exportarJSON(){
const dataStr = JSON.stringify(datos, null, 2);
const blob = new Blob([dataStr], {type:"application/json"});
const url = URL.createObjectURL(blob);
const a = document.createElement("a");
a.href = url;
a.download = "datos.json";
a.click();
URL.revokeObjectURL(url);
}

function borrarTodo(){
if(confirm("¿Seguro que quieres borrar todo?")){
localStorage.removeItem("datos");
datos = [];
mostrarDatos();
}
}

mostrarDatos();

function probarDestructuring(){

const person = {
  name: 'Camila Calderon',
  age: 20,
  city: 'Cali',
  profession: 'Diseño grafico'
};

const { name, age, profession } = person;

document.getElementById("resultadoDestructuring").textContent =
`Nombre: ${name} | Edad: ${age} | Profesión: ${profession}`;
}

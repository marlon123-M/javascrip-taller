//para el titulo
console.log("hola mundo");
//

let titulo = document.getElementById("titulo");
titulo.textContent = "hola desde JavaScript";


let parrafo = document.getElementById("parrafo");
parrafo.style.fontSize = "20px";
parrafo.style.color = "red";


let boton = document.getElementById("miBoton");
boton.addEventListener("click", () => {
  alert("¡Botón presionado!");
});

//para que aparesca un boton que diga saludar 
let saludarBtn = document.getElementById("saludarBtn");
let tituloSaludo = document.getElementById("titulo-saludo");
let nombreInputSaludo = document.getElementById("nombre"); 
 
 //para que funcione el boton al hacerle clikp salude 
saludarBtn.addEventListener("click", () => {
  let nombre = nombreInputSaludo.value;
  tituloSaludo.textContent = "Hola " + nombre;
});


let contador = 0;
function sumar() {
  contador++;
  document.getElementById("contador").textContent = "Clicks: " + contador;
}


let itemInput = document.getElementById("item");
let agregarBoton = document.getElementById("agregarBtn");
let lista = document.getElementById("lista");
//lista
agregarBoton.addEventListener("click", () => {
  let texto = itemInput.value.trim();
  if (texto !== "") {
    let li = document.createElement("li");
    li.textContent = texto;
    lista.appendChild(li);
    itemInput.value = "";
  }
});

const imagen = document.getElementById("imagen");
const botonCambiar = document.getElementById("cambiarImgBtn");
const rutaimagen1 = "imagen-ejemplo";
const rutaimagen2 = "imagen1-ejemplo.JPG";

botonCambiar.addEventListener("click", () => {
  imagen.src = rutaimagen2;
});



document.getElementById("formulario").addEventListener("submit", (e) => {

    const nombre1 = document.getElementById("nombre1").value;
    const apellido = document.getElementById("apellido").value;
    const edad = parseInt(document.getElementById("edad").value);
    
    const mensaje = edad >= 18 ? "mayor de edad" : "menor de edad";
    alert(nombre1 + " " + apellido + ", eres " + mensaje);


  });

  const num1 = document.getElementById("num1");
  const num2 = document.getElementById("num2");
  const resultado = document.getElementById("resultado");

  function calcular(operacion) {
    const a = parseFloat(num1.value);
    const b = parseFloat(num2.value);
    let res;

    if (isNaN(a) || isNaN(b)) {
      res = "Por favor ingresa números válidos";
    } else {
      switch (operacion) {
        case "sumar": res = a + b; break;
        case "restar": res = a - b; break;
        case "multiplicar": res = a * b; break;
        case "dividir": res = b !== 0 ? a / b : "Error: división por cero"; break;
      }
    }

 resultado.textContent = "Resultado: " + res;

  }

  document.getElementById("sumar").addEventListener("click", () => calcular("sumar"));
  document.getElementById("restar").addEventListener("click", () => calcular("restar"));
  document.getElementById("multiplicar").addEventListener("click", () => calcular("multiplicar"));
  document.getElementById("dividir").addEventListener("click", () => calcular("dividir"));
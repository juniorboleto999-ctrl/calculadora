const ctx =
document.getElementById(
'grafica'
).getContext('2d');

let grafica;

/* CONTADOR */

async function contadorReal(){

try{

const respuesta =
await fetch(
'https://api.countapi.xyz/hit/proyecto-integrales/visitas'
);

const data =
await respuesta.json();

document.getElementById(
'contadorOnline'
).innerHTML =
data.value;

}

catch(error){

document.getElementById(
'contadorOnline'
).innerHTML =
'Error';

}

}

contadorReal();

/* FUNCIONES */

function obtenerFuncion(x){

const personalizada =
document.getElementById(
'funcionPersonalizada'
).value;

if(personalizada !== ''){

return eval(personalizada);

}

const tipo =
document.getElementById(
'funcion'
).value;

switch(tipo){

case 'x2':
return x*x;

case 'x3':
return x*x*x;

case 'sen':
return Math.sin(x);

case 'log':
return Math.log(x);

default:
return x;

}

}

/* INTEGRAL */

function calcularIntegral(){

const a =
parseFloat(
document.getElementById('a').value
);

const b =
parseFloat(
document.getElementById('b').value
);

const n =
parseInt(
document.getElementById('n').value
);

const metodo =
document.getElementById(
'tipoRiemann'
).value;

document.getElementById(
'valorN'
).innerHTML = n;

let labels = [];
let datos = [];

for(let x=a; x<=b; x+=0.1){

labels.push(x.toFixed(1));

datos.push(
obtenerFuncion(x)
);

}

const dx = (b-a)/n;

let suma = 0;

let rectangulos = [];

for(let i=0; i<n; i++){

let x;

if(metodo==='izquierda'){

x = a + i*dx;

}

else{

x = a + (i+1)*dx;

}

const y =
obtenerFuncion(x);

suma += y*dx;

rectangulos.push(y);

}

if(grafica){

grafica.destroy();

}

grafica = new Chart(ctx,{

type:'bar',

data:{

labels:labels,

datasets:[

{

type:'line',

label:'Función',

data:datos,

borderColor:'#2563eb',

backgroundColor:
'rgba(37,99,235,.3)',

fill:true,

tension:.3

},

{

label:'Rectángulos',

data:rectangulos,

backgroundColor:
'rgba(250,204,21,.5)',

borderColor:'#facc15'

}

]

}

});

document.getElementById(
'resultado'
).innerHTML =

`
✅ Área aproximada:
<br><br>
<b>${suma.toFixed(4)}</b>
`;

}

/* DERIVADAS */

function calcularDerivada(){

const tipo =
document.getElementById(
'funcionDerivada'
).value;

let resultado='';

switch(tipo){

case 'x2':
resultado='d/dx(x²)=2x';
break;

case 'x3':
resultado='d/dx(x³)=3x²';
break;

case 'sen':
resultado='d/dx(sen(x))=cos(x)';
break;

case 'log':
resultado='d/dx(ln(x))=1/x';
break;

}

document.getElementById(
'resultadoDerivada'
).innerHTML =
resultado;

}

/* IA */

function asistente(){

const pregunta =
document.getElementById(
'pregunta'
).value.toLowerCase();

let respuesta='';

if(
pregunta.includes('integral')
){

respuesta =
'📘 Una integral calcula áreas.';

}

else if(
pregunta.includes('derivada')
){

respuesta =
'📗 La derivada mide cambios.';

}

else{

respuesta =
'🤖 Pregunta sobre cálculo.';

}

document.getElementById(
'respuestaAsistente'
).innerHTML =
respuesta;

}

/* QUIZ */

function quiz(tipo){

const mensaje =
document.getElementById(
'mensajeQuiz'
);

if(tipo==='correcta'){

mensaje.innerHTML =
'✅ Correcto';

}

else{

mensaje.innerHTML =
'❌ Incorrecto';

}

}

/* LIKES */

let likes =
localStorage.getItem(
'likesProyecto'
);

if(likes===null){

likes=0;

}

document.getElementById(
'contadorLikes'
).innerHTML =
likes;

function darLike(){

likes++;

localStorage.setItem(
'likesProyecto',
likes
);

document.getElementById(
'contadorLikes'
).innerHTML =
likes;

}

/* COMENTARIOS */

function agregarComentario(){

const input =
document.getElementById(
'comentarioInput'
);

const lista =
document.getElementById(
'listaComentarios'
);

if(input.value.trim() !== ''){

const comentario =
document.createElement('div');

comentario.className =
'comentario';

comentario.innerHTML =
'💬 ' + input.value;

lista.appendChild(
comentario
);

input.value='';

}

}

calcularIntegral();
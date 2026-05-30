//Operadores matemáticos

let a, b;
let c, d;

let suma, resta,mult,div,residuo,potencia;
//obtener los datos atraves del usuario
a=prompt("Ingrese un numero");
b=prompt("Ingrese otro numero");

// resultado de las operaciones

suma = a + b;//Aquí la operacion da un error debido a que se concatenan los datos
document.write("La suma es: ",suma,"<br>");
console.log("La suma es: ",suma)

resta = a - b;//Aquí la operacion da un error debido a que se concatenan los datos
document.write("La resta es: ",resta,"<br>");
console.log("La resta es: ",resta);

mult = a * b;
document.write("La multiplicación es: ",mult,"<br>");
console.log("La multiplicación es: ",mult);

residuo = a % b;
document.write("El residuo es: ",residuo,"<br>");
console.log("El residuo es: ",residuo);

potencia = a ** b;
document.write("La potencia es: ",potencia,"<br>");
console.log("La potencia es: ",potencia);


c=prompt("Ingrese un numero");
d=prompt("Ingrese otro numero");

suma= c + d 
resta = c - d
mult = c * d
div = c / d
residuo = c % d
potencia = c ** d
document.write("Los resultados de las operaciones son:",
"suma: ",suma,"<br>",
"resta: ",resta,"<br>",
"multiplicación: ",mult,"<br>",
"división: ",div,"<br>",
"residuo: ",residuo,"<br>",
"potencia: ",potencia,"<br>",
);

console.log("Los resultados de las operaciones son:",
"suma: ",suma,"<br>",
"resta: ",resta,"<br>",
"multiplicación: ",mult,"<br>",
"división: ",div,"<br>",
"residuo: ",residuo,"<br>",
"potencia: ",potencia,"<br>",

) 

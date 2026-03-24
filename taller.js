// Ejercicio 1.1-
var nombre = "Juan";
console.log(nombre);

nombre = "Pedro";
console.log(nombre);

// Ejercicio 1.2
const nombreConst = "Juan";


// Ejercicio 1.3
if (false) {
  let edad = 22;
}



// Ejercicio 2.1
let texto = "Hola";
let numero = 10;
let booleano = true;
let nulo = null;
let indefinido;

console.log(typeof texto);
console.log(typeof numero);
console.log(typeof booleano);
console.log(typeof nulo);
console.log(typeof indefinido);

// Ejercicio 2.2
let persona = {
  nombre: "Juan",
  edad: 22
};

let hobbies = ["futbol", "musica", "videojuegos"];

console.log(typeof persona);
console.log(typeof hobbies);


// Ejercicio 3.1
let numero1 = 10;
let numero2 = "5";

console.log(numero1 + numero2);
console.log(numero1 * numero2);

// Ejercicio 3.2
console.log(String(25));
console.log(Number("100"));
console.log(Boolean(""));
console.log(Boolean("hola"));


// Ejercicio 4.1
console.log(10 === "10");
console.log(10 == "10");

// Ejercicio 4.2
let num = 7;

if (num % 2 === 0) {
  console.log("Par");
} else {
  console.log("Impar");
}

// Ejercicio 4.3
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Ejercicio 4.4
try {
  throw new Error("Error");
} catch (error) {
  console.log("Ocurrio un error");
}


// Ejercicio 5.1
function multiplicar(a, b) {
  return a * b;
}
console.log(multiplicar(2, 3));

// Ejercicio 5.2
const multiplicar2 = (a, b) => a * b;
console.log(multiplicar2(4, 5));

// Ejercicio 5.3
const saludar = () => "Hola a todos";
console.log(saludar());


// Ejercicio 6.1
let globalVar = "global";

function prueba() {
  let localVar = "local";
  console.log(globalVar);
  console.log(localVar);
}

prueba();




// Ejercicio 6.2
let coche = {
  marca: "Toyota",
  mostrarMarca: function () {
    console.log(this.marca);
  }
};

coche.mostrarMarca();


// Ejercicio 7.1
let frutas = ["Manzana", "Banana"];
console.log(frutas);

frutas.push("Naranja");
console.log(frutas);

frutas.pop();
console.log(frutas);

// Ejercicio 7.2
let numeros = [1, 2, 3];

let dobles = numeros.map(function(n) {
  return n * 2;
});
console.log(dobles);

let mayores = numeros.filter(function(n) {
  return n > 1;
});
console.log(mayores);

// Ejercicio 7.3
frutas.forEach(function(fruta) {
  console.log(fruta);
});

console.log(frutas.find(function(f) {
  return f === "Banana";
}));

console.log(frutas.findIndex(function(f) {
  return f === "Manzana";
}));


// Ejercicio 8.1
let libro = {
  titulo: "1984",
  autor: "Orwell",
  mostrarInfo: function () {
    console.log(this.titulo + " - " + this.autor);
  }
};

libro.mostrarInfo();


// Ejercicio 8.2
class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }

  saludar() {
    return "Hola soy " + this.nombre;
  }
}

let animal1 = new Animal("Leon");
console.log(animal1.saludar());


// Ejercicio 8.3
class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre);
    this.raza = raza;
  }
}

let perro1 = new Perro("Max", "Labrador");
console.log(perro1.saludar());
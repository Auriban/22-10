/*1. Crear un objeto Persona
Enunciado:
Crea un objeto persona que tenga las propiedades: nombre, edad, y ciudad. Luego, imprime cada propiedad por separado en la consola.*/

const persona = {
    nombre: "Asier",
    edad: 25,
    ciudad: "llodio"

}

//console.log(persona.nombre); 
//console.log(persona.edad); 
//console.log(persona.ciudad);

/* 2. Modificar propiedades
Enunciado:
A partir del objeto persona anterior, cambia el valor de la propiedad ciudad y añade una nueva propiedad llamada profesión. Luego, imprime el objeto actualizado en la consola.*/

persona.ciudad = "bilbao";
persona.profesion = "programador";

//console.log(persona)



/*3. Objeto Libro
Enunciado:
Crea un objeto llamado libro con las propiedades titulo, autor, y añoPublicacion. Añade un método llamado resumen que devuelva una cadena con un resumen del libro. Ejemplo de salida: "El libro 'Cien años de soledad' fue escrito por Gabriel García Márquez en 1967." */

const libro ={
    titulo: "Harry Potter",
    autor: "JK Rowling",
    añoPublicacion: 1999
}

//console.log(`El libro ${libro.titulo} fue escrito por ${libro.autor} en ${libro.añoPublicacion}.`);



/* 4. Array de objetos
Enunciado:
Crea un array llamado estudiantes que contenga tres objetos. Cada objeto debe representar un estudiante con las propiedades: nombre, edad, y notaFinal. Luego, recorre el array e imprime el nombre y la nota final de cada estudiante.*/

let estudiante = [
        {
            nombre: "Ane",
            edad: 22,
            notaFinal:8
        },

        {
            nombre:"Eva",
            edad:33,
            notaFinal:9
        },

        {
            nombre:"Jon",
            edad: 16,
            notaFinal: 6
        },
];
  

/*estudiante.forEach(function(estudiante) {
  console.log("Nombre:", estudiante.nombre, " Nota final:", estudiante.notaFinal);
});*/


/* 5. Método para calcular la edad
Enunciado:
Crea un objeto persona con las propiedades nombre, anioNacimiento, y un método llamado calcularEdad que devuelva la edad actual de la persona basado en el año de nacimiento. */

const persona1 = {
    nombre:"Juan",
    anioNacimiento: 2000,

}

//NO SE HACERLO

/* 6. Objeto Coche
Enunciado:
Crea un objeto llamado coche con las propiedades marca, modelo, año y velocidadActual. Añade un método acelerar que incremente la velocidad actual en 10 unidades y otro método frenar que disminuya la velocidad actual en 10 unidades. Asegúrate de que la velocidad no sea negativa. */

const coche = {
    marca:"seat",
    modelo:"leon",
    año:2002,
    velocidadActual: 50
   
};

function acelerar() {
    this.velocidadActual = this.velocidadActual + 10;
  console.log("Voy a ", this.velocidadActual, "km/h");
}

function frenar() {
    this.velocidadActual = this.velocidadActual - 10;
  console.log("Voy a ",  this.velocidadActual, "km/h");
}

coche.acelerar = acelerar;
coche.frenar = frenar;
//coche.acelerar(); 
//coche.frenar(); 

/*7. Recorrer un objeto
Enunciado:
Crea un objeto producto con las propiedades nombre, precio, cantidad. Usa un ciclo for...in para imprimir todas las propiedades y sus valores. */

const producto = {
    nombre: "lápiz",
    precio: 1,
    cantidad: 10,
}

for(let valores in producto){
    if(producto.hasOwnProperty(valores)){
 //       console.log(`${valores} = ${producto[valores]}`);
    }
};

/*8. Contar propiedades
Enunciado:
Crea un objeto animal con al menos cinco propiedades. Luego, escribe una función que cuente y devuelva el número de propiedades que tiene el objeto. */

const animal = {
    tipo: "mamifero",
    alimentación: "omnívoro",
    tamaño:"pequeño",
    ejemplares: 50,
    lugar: "Asia"

}

//function contarPropiedades
//NO SE HACERLO

/*9. Objeto dentro de otro objeto
Enunciado:
Crea un objeto empresa que tenga las propiedades nombre y direccion. La propiedad direccion debe ser otro objeto con calle, ciudad, y codigoPostal. Luego, accede a las propiedades del objeto anidado e imprímelas. */

const empresa = {
    nombre: "Woza",
    dirección: {
        ciudad: "Bilabo",
        calle:"lapurdi",
        codigoPostal: 20002
    },
};

//console.log(empresa["dirección"])

/*10. Añadir métodos a objetos
Enunciado:
Crea un objeto cuentaBancaria con las propiedades titular, saldo. Añade métodos depositar y retirar que modifiquen el saldo según sea necesario. El método retirar debe asegurarse de que no se pueda retirar más dinero del que hay disponible. */

const cuentaBancaria = {

    titular: "Ane",
    saldo: 100
}

function retirar() {

    if (condition) {
            this.saldo = this.saldo > 100;
            console.log("Hass quitado", this.saldo, "€");
    } else {
        
    }

}




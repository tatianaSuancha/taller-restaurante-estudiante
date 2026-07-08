const prompt = require('prompt-sync')();
//Base comun
let menu = [
    { nombre: "bandeja paisa", precio: 23000, categoria: "fuerte", disponible: true },
    { nombre: "malteada fresa y banano", precio: 8000, categoria: "bebida", disponible: true },
    { nombre: "malteada piña", precio: 9000, categoria: "bebida", disponible: true },
    { nombre: "brownie con helado", precio: 10000, categoria: "postre", disponible: false },
    { nombre: "cheesecake limon", precio: 5000, categoria: "postre", disponible: true },
    { nombre: "cheesecake mora", precio: 5000, categoria: "postre", disponible: false },
    { nombre: "sancocho de gallina", precio: 18000, categoria: "entrada", disponible: true }
];
//Reto 1
function mostrarMenuBasica(menu) {
    console.log ("--------------EL MENU DEL DIA DE  HOY ---------------")
    for (let i = 0; i < menu.length; i++) {
        console.log("Nombre del plato : "+ menu[i].nombre + "\n que tiene un valor de " + menu[i].precio);
        
    }    
    console.log("-----------FIN DEL MENU ----------------------------")
}
//Reto 2
function soloDisponibles(menu) {
    let menuActualizado =[];   
    for (let i = 0; i < menu.length; i++) {
        if (menu[i].disponible === true) {
            menuActualizado.push(menu[i]);   
        }        
    }
    return menuActualizado; 
}

//Reto 3

let pedido = []
pedido.push(menu[0]);//esta es bandeja paisa
pedido.push(menu[2]);//malteda piña
pedido.push(menu[3]);//brownie con helado
pedido.pop();
//console.log(pedido)

//Reto 4

let pedido1 =[menu[0],menu[3],menu[4]]

function calcularCuenta(pedido) {
    let suma = 0
    for (let i = 0; i < pedido.length; i++) {
      suma += pedido[i].precio;
    }
    let iva =suma * 0.19;
    return suma + iva;
    
}
let total = calcularCuenta(pedido1);
//console.log("El total a pagar es: " + total);

//Reto 5
function mostrarMenu(menu) {
    console.log ("--------------EL MENU DEL DIA DE  HOY ---------------")
    console.log("tenemos las siguientes opciones : ")
    for (let i = 0; i < menu.length; i++) {
        console.log((i+1) + ")." + " Nombre del plato : "+ menu[i].nombre + "\n su precio es :  " + menu[i].precio);
        
    }    
    console.log("-----------FIN DEL MENU ----------------------------")

}

mostrarMenu(menu);
let numeroPLato = Number(prompt("ingresa el número del plato que deseas (ej. 1, 2, 3...): "));
let pedido2 =[]
pedido2.push(menu[numeroPLato-1])
console.log (pedido2)
let saldo =calcularCuenta(pedido2);
console.log("El total a pagar es: " + saldo);

//bonus
function platosPorCategoria(menu,categoria) {
    let menuCategoria = [];
    for (let i = 0; i < menu.length; i++) {
        if (categoria === menu[i].categoria) {
            menuCategoria.push(menu[i]);
        }    
    } 
    return menuCategoria
}

let bebidas = platosPorCategoria(menu, "bebida");
console.log("Bebidas disponibles:");
mostrarMenu(bebidas);

//mostrarMenu(soloDisponibles(menu));
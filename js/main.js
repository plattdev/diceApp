//Clase Dado BASICO, de 6 caras
class DadoBasico {
    constructor(tamano, material, cantosRedondeados) { //parámetros de la clase
        //propiedades del dado básico
        this.caras = 6 //propiedad fija para el dado básico
        this.color = "blanco" 
        this.colorLetra = "negro"
        this.tamano = tamano //propiedad variable
        this.material = material
        this.cantosRedondeados = cantosRedondeados
    }

    //Método para tirar el dado que serán heredados
    tirar() {
        return Math.floor(Math.random() * this.caras) + 1 //return lo necesitas porque devuelve un resultado, que usamos en HTML, y this.caras porque será diferente en cada dado
    }
}

//Clases herencia
class Dado4caras extends DadoBasico {
    constructor(tamano, material, cantosRedondeados) { //parámetros de la clase hija
        super(tamano, material, cantosRedondeados) //heredas las propiedades del padre
        this.caras = 4
        this.color = "verde"
        this.colorLetra = "blanco"
    }
}

class Dado8caras extends DadoBasico {
    constructor(tamano, material, cantosRedondeados) {
        super(tamano, material, cantosRedondeados)
        this.caras = 8
        this.color = "azul"
        this.colorLetra = "blanco"
    }
}

class Dado10caras extends DadoBasico {
    constructor(tamano, material, cantosRedondeados) {
        super(tamano, material, cantosRedondeados)
        this.caras = 10
        this.color = "lila"
        this.colorLetra = "blanco"
    }
}

//LÓGICA para crear un dado y tirarlo
//creas un objeto en JS luego un elemento en DOM y lo rellenas con el resultado del dado
//1- Crear la nueva instancia del dado y tirarlo cuando pulsamos la imagen del dado elegido

document.getElementById("dado6").addEventListener("click", function () {
    const dado6 = new DadoBasico("standard", "plástico", true) //Lo ideal sería crear el objeto dado6 una sola vez fuera del event listener (arriba de document...) y reutilizarlo cada vez que se haga clic. ESTE ES EL OBJETO.
    const resultado = dado6.tirar() //numerito del dado que sale

    const divDado6 = document.createElement("div")
    divDado6.classList.add("dado", "dado6")
    document.querySelector("main").appendChild(divDado6)
    const numeroDado6 = document.createElement("h1")
    numeroDado6.textContent = resultado
    divDado6.appendChild(numeroDado6)
}) 


document.getElementById("dado4").addEventListener("click", function () {
    const dado4 = new Dado4caras("standard", "plástico", true) //Lo ideal sería crear el objeto dado6 una sola vez fuera del event listener (arriba de document...) y reutilizarlo cada vez que se haga clic. ESTE ES EL OBJETO.
    const resultado = dado4.tirar() //numerito del dado que sale

    const divDado4 = document.createElement("div")
    divDado4.classList.add("dado", "dado4")
    document.querySelector("main").appendChild(divDado4)
    const numeroDado4 = document.createElement("h1")
    numeroDado4.textContent = resultado
    divDado4.appendChild(numeroDado4)
})



//2- SOLO tirar los dados que hay creados, tener un mecanismo
document.getElementById("botonTirar").addEventListener("click", function () {
    const dados4 = document.querySelectorAll(".dado4 h1") //dados devuelve un OBJETO ARRAY, podemos usar un forEach. fueron creados como divs con clase dado4, dentro tienen un h1
    const dados6 = document.querySelectorAll(".dado6 h1")
    const dados8 = document.querySelectorAll(".dado8 h1")
    const dados10 = document.querySelectorAll(".dado10 h1")

    dados4.forEach(function (h1DelDado) { //forEach es un loop que funciona solo con objetos que se puedan iterar
        h1DelDado.textContent = Math.floor(Math.random() * 4) + 1 //tirar el dado de 4 caras
    })
    dados6.forEach(function (h1DelDado) {
        h1DelDado.textContent = Math.floor(Math.random() * 6) + 1 //tirar el dado de 6 caras
    })
    dados8.forEach(function (h1DelDado) {
        h1DelDado.textContent = Math.floor(Math.random() * 8) + 1 //tirar el dado de 8 caras
    })
    dados10.forEach(function (h1DelDado) {
        h1DelDado.textContent = Math.floor(Math.random() * 10) + 1 //tirar el dado de 10 caras
    })
})


//Si hago un clic encima de un dado, y un dado es un div con clase dado, ese div se elimina del DOM
document.querySelector("main").addEventListener("click", function (evento) {
    if (evento.target.classList.contains("dado")) { 
        evento.target.remove()
    }
})


//en que coordenadas está el dado que he tirado ahora
//me puedo mover por la pantalla y ver las con coords X Y
//dado solo puedes ir de 0 a 350px en X y en Y de 0 a 500px
document.getElementById("dado6").addEventListener("click", function () {
    const tiraDado6 = new DadoBasico("standard", "plástico", true) 
    const resultado = tiraDado6.tirar()

    const divDado6 = document.createElement("div")
    divDado6.classList.add("dado", "dado6")
    
    //Generar coordenadas aleatorias
    const coordX = Math.floor(Math.random() * 350) //0 a 350px
    const coordY = Math.floor(Math.random() * 500) //0 a 500px

    //Asignar las coordenadas al dado
    divDado6.style.position = "absolute"
    divDado6.style.left = coordX + "px"
    divDado6.style.top = coordY + "px"

    document.querySelector("main").appendChild(divDado6)
    const numeroDado6 = document.createElement("h1")
    numeroDado6.textContent = resultado
    divDado6.appendChild(numeroDado6)
})
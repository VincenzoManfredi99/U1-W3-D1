// ESERCIZIO 1

const collage = (str1, str2)=>{
    return str1.slice(0,2) + str2.slice(-3)
}

console.log(collage('Ciaone', "melanzana"))

// ESERCIZIO 2 (for)
  
const numCasuali= []

for(i=0; i<10; i++){
    let numRandom = Math.ceil(Math.random()*100)
    numCasuali.push(numRandom)
}

console.log(numCasuali)

//ESERCIZIO 3 (filter)

const numeri = [15, 22, 48, 3, 99, 70, 12, 5, 81, 40]

const nPari = numeri.filter(n1 => n1 % 2 === 0)

console.log(nPari)

//ESERCIZIO 4
let somma= 0

const sommaTot = numeri.forEach(n=> somma +=n)

console.log(somma)

//Esercizio 6

const inc = numeri.map(n=> n * 3)

console.log(inc)

//Esercizio 7

const arrayString = ['ciao', 'proviamo', 'se', 'funziona']

const contStr = arrayString.map(str=> str.length)

console.log(contStr)

//Esercizio 8


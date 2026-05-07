const prompt = require('prompt-sync')()

const numeros = [10, 20, 25, 30, 35, 40, 45, 50]

for(i = 0; i < numeros.length; i++){
console.log(numeros[i]);

}

console.log("Números maiores que 10:");
for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] > 10) {
    console.log(numeros[i]);
  }
}
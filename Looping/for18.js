const prompt = require('prompt-sync')()
let batas = parseInt(prompt('Masukkan jumlah perkalian:'))
for(let i = 1; i <= batas; i++) {
    let hasil1 = 1 * i
    let hasil2 = 2 * i
    console.log('1 x ' + i + ' = ' + hasil1 + '   2 x ' + i + ' = ' + hasil2)
}
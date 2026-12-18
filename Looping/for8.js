let teks = ' '
let jumlah = 0
for(let i = 2; i <= 10; i += 2) {
    if(i < 10) {
        teks += i + ' + '
    } else {
        teks += i + ' = '
    }
    jumlah += i
}
console.log(teks + jumlah)
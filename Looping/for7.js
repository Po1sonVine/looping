let teks = ''
let jumlah = 0
for(let i = 1; i <= 5; i += 2) {
    if(i < 5) {
        teks += i + ' + '
    } else {
        teks += i + ' = '
    }
    jumlah += i
}
console.log(teks + jumlah)
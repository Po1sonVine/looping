const prompt = require('prompt-sync')()
let banyakData = parseInt(prompt('Mau masukkan berapa nilai?'))
let jumlahNilai = 0
for(let i = 1; i <= banyakData; i++) {
    let nilai = parseFloat(prompt('Masukkan nilai ke-' + i + ':'))
    jumlahNilai += nilai
}
let rata = jumlahNilai / banyakData
console.log('Jumlah: ' + jumlahNilai)
console.log('Rata-rata: ' + rata)
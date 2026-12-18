let abjad = ['a', 'b', 'c', 'd', 'e']
for(let i = 0; i < abjad.length; i++) {
    let baris = ' '
    for(let j = 1; j <= 5; j++) {
        baris += abjad[i] + ' '
    }
    console.log(baris)
}
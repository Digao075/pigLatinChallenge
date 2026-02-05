function translatePigLatin(str){
    let vowels = ['a','e','i','o','u'];
    let cluster = '';

for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) {
        break;
        } else {
            cluster += str[i];
        }
    }

    if (cluster == '') {
        return str + 'way'
    } else {
        return str.slice(cluster.length,) + cluster + 'ay'
    }
}

console.log(`"consonant" -> ${translatePigLatin("consonant")}`);
console.log(`"algorithm" -> ${translatePigLatin("algorithm")}`);
console.log(`"glove"     -> ${translatePigLatin("glove")}`);
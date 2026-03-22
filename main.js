
let sentences = [
    "Olá", "Oi", "Tudo bem?", "Beleza?", "Tranquilo", "Como vai?", "E aí?", "Na moral?", "De boa?",
    "Você está bem?", "Tá legal?"
];

let compare = "beleza";

function diffFinder(text1, text2){
    let i1 = 0, i2 = 0;
    let min_match = 2;
    let farest = 20;
    let results = [];
    
    while ((i1+min_match) < text1.length && (i2+min_match) < text2.length){
        let size = min_match;
        if (text1.substr(i1, size) == text2.substr(i2, size)){
            do {
                size++;
            } while(text1.substr(i1, size) == text2.substr(i2, size) && ((i1+size)<=text1.length) && ((i2+size)<=text2.length));
            size--;
            results.push({ "v": "MATCH", "str": text1.substr(i1, size) });
            //console.log(JSON.stringify(results[results.length-1], null, 4));
            i1 += size;
            i2 += size;
        }
        else {
            let ni2 = i2;
            while ((text1.substr(i1, size) != text2.substr(ni2, size)) && ((ni2+size)<text2.length) && ((ni2-i2)<(farest))){
                ni2++;
            }
            if (((ni2+size) >= text2.length) || ((ni2-i2)>=(farest))){
                if ((results.length > 0) && (results[results.length-1].v == "DELETE")){
                    results[results.length-1].str += text1[i1];
                }
                else {
                    results.push({ "v": "DELETE", "str": text1[i1] });
                    //console.log(JSON.stringify(results[results.length-1], null, 4));
                }
                i1++;
            }
            else {
                results.push({ "v": "ADD", "str": text2.substr(i2, ni2-i2) });
                //console.log(JSON.stringify(results[results.length-1], null, 4));
                i2 = ni2;
            }
        }
    }
    
    if (i1 < text1.length) results.push({ "v": "DELETE", "str": text1.substr(i1) });
    if (i2 < text2.length) results.push({ "v": "ADD", "str": text2.substr(i2) });
    
    return results;
}

function diffCount(text1, text2){
    let i1 = 0, i2 = 0;
    let min_match = 2;
    let farest = 20;
    let results = { "MATCH": 0, "DELETE": 0, "ADD": 0 };
    
    while ((i1+min_match) < text1.length && (i2+min_match) < text2.length){
        let size = min_match;
        if (text1.substr(i1, size) == text2.substr(i2, size)){
            do {
                size++;
            } while(text1.substr(i1, size) == text2.substr(i2, size) && ((i1+size)<=text1.length) && ((i2+size)<=text2.length));
            size--;
            results.MATCH += size;
            i1 += size;
            i2 += size;
        }
        else {
            let ni2 = i2;
            while ((text1.substr(i1, size) != text2.substr(ni2, size)) && ((ni2+size)<text2.length) && ((ni2-i2)<(farest))){
                ni2++;
            }
            if (((ni2+size) >= text2.length) || ((ni2-i2)>=(farest))){
                results.DELETE++;
                i1++;
            }
            else {
                results.ADD += ni2-i2;
                i2 = ni2;
            }
        }
    }
    
    if (i1 < text1.length) results.DELETE += text1.length-i1;
    if (i2 < text2.length) results.ADD += text2.length-i2;
    
    return results;
}

console.log(JSON.stringify(diffCount(
    //"João e o pé de feijão",
    //"João e o di de feijão"
    "O rato roeu a roupa do rei de Roma e o rei ficou muito bravo.",
    "O rato cinza roeu a capa do rei de Roma; o rei ficou extremamente enfurecido."
    ), null, 4));

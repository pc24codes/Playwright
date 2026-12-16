// import { log } from "node:console";

let str = "parasuram";
let result = {};

for (let i = 0; i < str.length; i++) {
    let ch = str[i];

    if (result[ch]) {
        result[ch]++
    }
    else {
        result[ch] = 1;
    }
}

console.log(result);
//

let strNew = "parasuram";
let resultNew = new Map();

for (let i = 0; i < strNew.length; i++) {
    let ch = strNew[i];

    if (resultNew.has(ch)) {
        resultNew.set(ch, resultNew.get(ch) + 1)
    }
    else {
        resultNew.set(ch, 1)
    }
}

console.log(resultNew)
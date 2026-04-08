
let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));

let current = N;

for(let i=0;i<3;i++){
    if(current % 2 === 0){
        current = current/2 + seed;
    } else {
        current = current*3 - seed;
    }
}

let str = current.toString();
let result = "NO";

if(str.length === 3 && str[1] == seed){
    result = "YES";
}

alert(result + ", " + current);

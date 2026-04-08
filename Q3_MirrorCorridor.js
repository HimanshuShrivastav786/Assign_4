
let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));

function isPalindrome(n){
    let s = n.toString();
    return s === s.split('').reverse().join('');
}

let ans = -1;

for(let X=0; X<=100000; X++){
    let num = N + X;
    if(isPalindrome(num) && num % K === 0){
        ans = X;
        break;
    }
}

alert(ans);

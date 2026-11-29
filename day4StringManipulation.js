
function reverseString(input) {
    let result = "";
    for (let i = input.length - 1; i >= 0; i--) {
        result += input[i];
    }
    return result;
}

function isPalindrome(input) {
    return input === reverseString(input);
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("chandana"));

//console.log(reverseString("testleaf"));
//console.log(reverseString("playwright"));


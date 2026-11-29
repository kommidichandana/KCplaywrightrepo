function reverseString(input) {
    let chars = input.split("");
    let result = "";
    for (let i = chars.length - 1; i >= 0; i--) {
        result += chars[i];
    }
    console.log(result);
    return result;
}

function isPalindrome(input) {
    return input === reverseString(input);
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("chandana"));





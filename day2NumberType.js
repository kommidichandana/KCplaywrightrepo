function numberType(num) {
    if (num > 0) {
        return "Positive";
    } else if (num < 0) {
        return "Negative";
    } else {
        return "Neutral";
    }
}

let number = 5;
console.log(numberType(5));


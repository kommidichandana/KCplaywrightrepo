
let earray = ["kevin",2,4,true,undefined]
let erraylen = earray.length
console.log(erraylen)
console.log(earray[2])//4
///replace or modify array
earray[1]=55
console.log(earray)
//remove last value
//pop - delete one element ata the end of array

console.log(earray.pop())

//adding elements at the enf of array we can add one or more

console.log(earray.push("dev",20))

//shift - 1st element is removed
console.log(earray.shift())
console.log(earray)
//unshift- adds 1 or more elements to the start of array

console.log(earray.unshift("cha","chi"))

//splice

//slice - extracts the portion of the array

//reverse
console.log(earray.reverse())

//sort - based on ascii value it will sort

console.log(earray.sort())

// indexof

console.log(earray.indexOf(55))
// includes
console.log(earray.includes('dev'))
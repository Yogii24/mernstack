//Creating arrays:
let fruits = ["apple", "banana", "orange"];
let numbers = [1, 2, 3, 4, 5];
let mixed = [1, "hello", true, null];

console.log(fruits);
console.log(numbers);
console.log(mixed);

//reomove 5 from the array:
const arr =[3,1,2,5,2];
arr.splice(arr.indexOf(5), 1);
console.log(arr); 


//add 9 at the end of array
arr.push(9);
console.log(arr);

//remove the first element from array
arr.shift();
console.log(arr);

//concat two arrays
const arr2 = [10,20,30,40];
const combined = arr.concat(arr2);
console.log(combined);

//calculate the total length of two arrays
const totalLength = arr.length + arr2.length;
console.log(totalLength);

//remove the last element from the combined array

console.log(combined.pop());
console.log(combined);


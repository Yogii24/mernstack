/*const num = 5+3;
console.log(num);  */

const name ="yogesh";
const subString = name.slice(0,2);
console.log(subString)

const upperCase = name.toUpperCase();
console.log(upperCase);


/*let word = "typescript";
word="javascript";
console.log(word);*/

let word = "typescript";
let newWord = word.replace("type", "java");
console.log(newWord);


let greeting = "   Hello     World   ";
console.log(greeting.trim());
console.log(greeting.trim().split(/\s+/).join(' '));


const language = "nodejs";
/*let length = language.length;
console.log(length);*/

//find the index of j in language variable, output should be 4
const index = language.indexOf("j");
console.log(index);

//check if the framework variable contains 'js', output should be true
const framework = "nodejs";
const contain = framework.includes('ts');
console.log(contain);

//Lowercase
const newName ="YOGESH";
console.log(newName.toLowerCase());

//add
let a,b;
let sum = a+b;
console.log(sum);

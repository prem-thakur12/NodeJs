/* Chapter-1(Variable and decleration)

->var let const
-> The dead zone = utna area jitne me js ko pta hai ki variable exist krta h par vo aapko value nahi de skta(matlb initialize baad me kiya gya hai)

->Hoisting = ek variable ko jab js me banate h to vo variable do hisso me tootta hai or uska declare part uper chla jata h or uska initialization part niche reh jata hai.
a) var
var -> hoist -> undefined 
Function-scoped (or globally scoped if declared outside a function).
Can be redeclared and updated.
Hoisted (moved to the top of scope) but initialized with undefined.
Ex: var name = "John";
    var name = "Doe"; // Redeclaration allowed
    console.log(name); // Output: Doe

b) let (ES6+)
let -> hoist -> X 
Block-scoped (only accessible inside {} where declared).
Can be updated but not redeclared in the same scope.
Hoisted but not initialized (accessing before declaration causes an error).
Ex: let age = 25;
    age = 26; // Allowed
    let age = 30; ❌ Error: Cannot redeclare
    console.log(age); // Output: 26

c) const (ES6+)
const -> hoist -> X                       
Block-scoped.
Must be initialized at declaration.
Cannot be updated or redeclared (but objects/arrays can have their contents changed).
Ex: const PI = 3.1416;
    PI = 3.14; ❌ Error
    const person = { name: "Alice" };
    person.name = "Bob"; // Allowed (object properties can change)
    console.log(person.name); // Output: Bob

*/

/* Chapter-2(Datatypes Typesystem)

-> Primitive- aisi sari value jinko copy krne par tumhe ek real copy mil jaye.
(string, number, boolean, null, undefined, symbol, bigint)
-> Refrence- inko copy krne par real copy nahi milegi but apko refrence milega parent ka.
(arrays, objects, functions)

String = data present in '' "" ``
Number = integer 12, 12.3, 15
Boolean = True and false
Null = absence of value
Undefined = bydefault value of a empty variable given by js engine
Symbol = unique immutable value
Bigint = very large integers

<-Dynamic Typing = JS me static typing nhi h and yaha par h dynamic typing jiska mtlb h aap data ko change kr skte ho jaise->
let a=20;
a=true;
a="harsh";
a=[];
a=null;
*/

/* Chapter-3(Operators)
special symbols or keywords in JavaScript used to perform operations on values`r` (operands).
Arithmatic -> + - / * % **
Comparison -> = == === != !== >= < >
Logical -> && || !
Assignment -> = += -= *= /= %=
Unary -> + - ! typeof ++ --
Ternary -> ?:
*/

/* Chapter-4(Control Flow Statements)
Conditions dene ke liye use hote hai
if else else if
switch case
early return pattern like
if(marks>50) retrun"B+";
if(marks>70) retrun"A+";
*/

/* Chapter-5(Loops)
Repeat karne ko loop kehte hai
#for loop
kaha se jana h -> kaha tak jana h -> kaise jana h
1-40 for
20-30 for
for(start; end; change){
console.log(i);
}

#while loop
kaha se jana h -> kab rukna h -> kaise jana h
hello na aajaye - while
lal color ka ped ho - while
start             let i=1;
while(end){       while (i<32){
  //code             console.log(i);
  change             i++;
}                   }

#do-while - do 1 baar jrur chlega
let i=1;
do{
console.log(i);
i++;
}
while(i<20)

#Break-yahi pe rukna hai
#Continue-isko chhod do or aage bado
*/
//Practice quetions on loops

/* Chapter-6(Functions)
Reusable block of code designed to perform a special task.
code turant na chale jab hum chlana chahe tab chle.
-> default function
We can give direct value to the perimeters like as
function prem(a=1,b=2)
-> Rest function (...)=convert value into array
-> Early return function
-> First class function-functions ko values ki trh treat kr skte hai
-> Higher order function-(HOF) is a function that either:
Takes one or more functions as arguments (callback functions), or
Returns another function as its result.
jo ki return kre 1 fn ya fir accept kre 1 fn apne parameter m.
-> Pure vs impure function
aisa fn ko bahar ki value(output) ko na badale 
aisa fn ko bahar ki value(output) ko badal de 
->closures-ek fn jo return kre 1 or fn or jo return hone fn use krega parent fn ka koi variable
-> Lexical scoping-scoping of physical position of a variable
->IIFE(immediately ivoked function expression)
jo fn turant chle bina call kre
(function (){
console.log("heyprem");
})();
->Hoisting-In JavaScript, hoisting is the behavior where variable, function, and class declarations are moved to the top of their scope (global or function scope) during the compilation phase, before the code is executed.
However, only the declarations are hoisted, not the initializations (assignments).
banne se pehle hum us chij ko use kr skte hai
function expression me ye chij nhi hogi only allowed in statements,,jaise
abcd();


function abcd(){
console.log("heyprem")
}
Qn) convert this fn into an arrow fn:
function multiply(a,b){
return a*b;
}
soln)
let multiply =(a,b)=> {
  return a*b;
}
Qn) What does the ...operator mean?
ans) function abcd(a,b,c,...val){
console.log(a,b,c,val);
}
abcd(1,2,3,4,5,6);
output= 1,2,3,[4,5,6]
Qn) What does it mean when we say "functions are first-class citizens"?
ans) Functions are treated like values.
*/

/* Chapter-7(Arrays)
Linear collection of things.
An array is a special type of object used to store multiple values in a single variable.
Creates,,Access,, modify
-> Array methods:-
let arr = [1,2,3,4,5];
1.push - arr.push(40)       // [1,2,3,4,5,40]  Adds elements to the end
2.pop - arr.pop()           // [1,2,3,4]       Removes the last element
3.shift - arr.shift() +      // [2,3,4,5]       Removes the first element
4.unshift - arr.unshift(0)  // [0,1,2,3,4,5]   Adds elements to the start
5.splice - arr.splice(2,2)  // [0,1,4,5]         Adds/removes elements at a specific index and return an array
6.slice - arr.slice(0,3)    gives new array[0,1,2]
7.Reverse - arr.reverse();  reverse the array
8.sort - let sr=arr.sort(function (a,b){
return a-b; // Arranged in ascending/deceding order
});

-> Iteration methods
let arr = [11,62,3,4,25];

// 1.Map() - jab nya array bnana ho purane array ke data ke basis par
let newarr = arr.map(function(val){
return 12;
}) o/p= newarr=[12,12,12,12,12]

// 2.Filter() - jo value hme purane array se nye array me chaiye
let newarr = arr.filter(function(val){
if (val>20) return true;
}) o/p= newarr=[62,25]

// 3.Reduce() - calculation ke baad sirf 1 value return ho calculation mtlb kuch bhi + - * / 
let ans = arr.reduce(function(prem, val){
return prem + val;
}, 0); o/p= 105 (sum of all array elements)

// 4.ForEach() - har 1 ke liye fn ko chlao
arr.forEach(function(val){
console.log(val)
}) o/p=  11
         62
         3
         4
         25
// 5.find() - for returning the specific value
let find = arr.find(function(val){
return value === 62;
}); o/p = 62

// 6.some() - for returning specific in boolean t/f
let any = arr.some(function(val){
return val>30;
}) o/p = true

// 7.every() - return value after checking all indexes 
and give values in boolean true/false
let eve = arr.every(function(val){
return val > 30;
}); o/p = false

-> Destructuring - assign name to the values  
let arr = [1,2,3,4,5];
let [a,b, ,d] = arr;
o/p -> a =1 b=2 d=4

-> spread operator - like as rest operator [...arr]
Qn)create an array with 3 fruits and prints the second
add mango at last and pineapple at first
replace banana with kiwi
remove the last item
add grapes and orange at index 1
extract only the middle 2 values
sort the array alphabatically and then reverse it
      
let fruit = ["apple","guava","banana"];
fruit[2];
fruit.push("mango");
fruit.unshift("pineapple");
fruit[2] = "kiwi";
fruit.pop();
fruit.splice(1,0, "grapes", "orange");
fruit.splice(2,2);
fruit.sort();
fruit.reverse();

Qn) Use .map() to square each number:
let arr = [1,2,3,4];
let newarr = arr.map(function(val){
  return val*val
})

Qn) Use .filter() to keep numbers greater than 10:
let arr = [5,12,8,20,3];
let newarr = arr.filter(function(val){
  if(val>10)return true;
})

Qn) Use .reduce() to find the sum of a array
let arr = [10,20,30];
let newarr = arr.reduce(function(sum,val){
return sum + val;
},6); 

Qn) Use .find() to get the first number less than 10:
let arr = [12,15,3,8,20];
let newarr = arr.find(function(val){
return val < 15;
})

Qn) Use .some() to check if any student below 35:
let arr = [45,60,28,90];
let newarr = arr.some(function(val){
return val<25;
})

Qn) Use .every() to check if all numbers are even:
let arr = [2,4,6,8,10];
let newarr = arr.every(function(val){
return val>1;
})

Qn) Destructure a array to get first and last name:
let arr = ["Prem","Thakur"];
let [firstname, lastname] = arr; 

Qn) Merge two arrays using spread operrator:
let a = [1,2];
let b = [3,4];
let c = [...a,...b];

Qn) Add india to the start with the help of spread:
let countries = ["USA", "UK"];
countries = ["India",...countries];

Qn) Clone this array properly (not by refrence):
let arr = [1,2,3];
let arr2 = [...arr];
*/

/* Chapter-8(Objects)
Objects in JavaScript are like real-world records – a collection of key-value pairs.
They help us store structured data (like a student, a product, or a user profile).
let student = {
name: "Ravi",
age: 21,
isEnrolled: true
};
-> Two notations
Dot = student.name = "Ravi";
Bracket = student["name"] = "Ravi";
-> Nesting and deep acess
-> Object destructing: to return object directly from more objects/functions.
->Deep cloning = use to prevent nested object
Make real copy of our object without changing the previous object.
let obj2 = JSON.parse(JSON.stringify(obj));
Qn) Create an object for a student with name, age, and isEnrolled.
let student = {
  name:"prem",
  age: 20,
  isEnrolled:"True"
}

Qn) Can an object key be a number or boolean? 
const obj = {
  true: "yes",
  42: "answer",
};
console.log(obj[42]);

Qn) Acess the first value of "first-name" from this object:
const user = {
  "fisrt-name": "Prem",
};
console.log(user["fisrt-name"]);

Qn) Given a dynamic key let key = "age", how will you access user[key]? 
let key = "age";
const user = {
  age: 26
};
console.log(user[key])

Qn) From the object below print the lattitude: 
const locations = {
  city: "Mathura",
  coordinates: {
    lat:72.2,
    lng:22.5
  },
};
console.log(locations.coordinates.lat);

Qn) Destructure the city and lat from the location object above:
let { city } = locations;
let { lat } = locations.coordinates;

Qn) Destructure the key "first-name" as a variable called firstName:
const user = {
  "first-name": "Harsh",
};
let {"first-name": firstName } = user;
console.log(firstName);

Qn) Use for-in to log all keys in this object:
const course = {
  title: "javascript",
  duration: "8 hours",
};
for(let key in course){
  console.log(key);
}

Qn) Use Object.entries() to print all key-value pairs as:
title:JavaScript
duration:8 Hours.
const course = {
  title:"JavaScript",
  duration: "4 Hours",
};
Object.entries(course).forEach(function(val){
  console.log(val[0] + ": " + val[1]);
});

Qn) Copy the above object using spread operator:
const obj1 = { info: { score: 80 }};
const clone = { ...obj1 };
clone.info.score = 100;
console.log(obj1.info.score);

Qn) Deep clone the obj1 safely:
const obj1 = { info: { score:80 } };
let newobj = JSON.parse(JSON.stringify(obj1));
newobj.info.score=100;

Qn) Rewrite this safely using optional chaining:
const person = {};
console.log(person?.profile?.name);

Qn) Use a variable to dynamically assign a property:
const key = "role";
let obj = {
  name:"Prem",
  [key]:"admin",
};
*/
let name = prompt("plz enter your name");
let age = prompt("plz enetr your age");
alert(`${name} is ${age} years old.`);
"use strict";

// 002 Equality in the console
// Write your guess as a comment above each console.log, then reload.

/*
 predictions: 

1. true
2. false
3. true ***
4. true
5. true or undefined
6. false

*/

// console.log(1 === 1); //true
// console.log(1 === "1"); //false
// console.log(0 === false); //false
// console.log(null === undefined); //false
// console.log("" === ""); //true
// console.log(NaN === NaN); //false

/*
 predictions: 

1. true, rule 
2. true, rule c
3. true, rule b
4. true, rule a
5. true, rule 
6. false , rule d
7. false, rule a
8. false, rule b


*/

// console.log("1. 1 == 1", 1 == 1);
// console.log('2. 1 == "1"', 1 == "1");
// console.log("3. 0 == false", 0 == false);
// console.log("4. null == undefined", null == undefined);
// console.log('5. "" == ""', "" == "");
// console.log("6. NaN == NaN", NaN == NaN);
// console.log("7. null == 0", null == 0);
// console.log('8. "" == false', "" == false);

const typedAge = "18"; // pretend this came from an input

console.log(typedAge === 18);
//1. i predict: false;
console.log(Number(typedAge) === 18);
//3. It would be true because string would become a number according to rule c using the ==. and its better to use === so that you are converting on purpose instead of letting javascript do it behind the scenes.

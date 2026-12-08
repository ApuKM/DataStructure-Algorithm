// Problem 16: Count Object Properties  [Easy]
// Description: Write a function countProperties(obj) that returns the number of properties in an object.
// Example:
// Input: {a: 1, b: 2, c: 3}  → Output: 3
// Hint: Use Object.keys().length.

function countProperties(obj) {
  const keys = Object.keys(obj);
  return (length = keys.length);
}
// console.log(countProperties({ a: 1, b: 2, c: 3 }));

// Problem 17: Merge Two Objects  [Easy]
// Description: Write a function mergeObjects(obj1, obj2) that merges two objects into one. If keys conflict, the second object's values win.
// Example:
// Input: {a:1}, {b:2}  → Output: {a:1, b:2}
// Hint: Use the spread operator or Object.assign().

function mergeObjects(obj1, obj2) {
  const returnedTarget = Object.assign(obj1, obj2);
  return returnedTarget;
}
// console.log(mergeObjects({ a: 1 }, { b: 2 }));

// Problem 18: FizzBuzz  [Easy]
// Description: Write a function fizzBuzz(n) that prints numbers from 1 to n. For multiples of 3 print 'Fizz', multiples of 5 print 'Buzz', multiples of both print 'FizzBuzz'.
// Example:
// Input: 15Output: 1,2,Fizz,4,Buzz,Fizz,7,8,Fizz,Buzz,11,Fizz,13,14,FizzBuzz
// Hint: Check divisibility with the % operator in the right order.

function fizzBuzz(n) {
  let i = 1;
  const arr = [];
  while (i <= n) {
    if (i % 3 === 0 && i % 5 === 0) {
      //checking the combined condition first is essential
      arr.push("FizzBuzz");
    } else if (i % 5 === 0) {
      arr.push("Buzz");
    } else if (i % 3 === 0) {
      arr.push("Fizz");
    } else {
      arr.push(i);
    }
    i++;
  }
  return arr;
}
// console.log(fizzBuzz(15));

// Problem 19: Invert an Object  [Easy]
// Description: Write a function invertObject(obj) that swaps the keys and values of an object.
// Example:
// Input: {a: 1, b: 2}  → Output: {1: 'a', 2: 'b'}
// Hint: Use Object.entries() and reduce().

function invertObject(obj) {
  const objectEntries = Object.entries(obj);

  return objectEntries.reduce((acc, curr) => {
    acc[curr[1]] = curr[0];
    return acc;
  }, {});
}
console.log(invertObject({ a: 1, b: 2 }));

// Problem 20: Find Duplicate Values in Array of Objects  [Medium]
// Description: Given an array of objects, write a function findDuplicateNames(arr) that returns names that appear more than once.
// Example:
// Input: [{name:'Ali'},{name:'Sara'},{name:'Ali'}]Output: ['Ali']
// Hint: Use a frequency map (object) to count occurrences.

function findDuplicateNames(arr) {
  //Frequency map
  const frequency = {};
  arr.forEach((element) => {
    const name = element.name;
    frequency[name] = (frequency[name] || 0) + 1;
  });
  const arrWithFreq = Object.entries(frequency);
  const freqAppers = arrWithFreq.filter((item) => item[1] > 1);
  const freqNames = freqAppers.map((item) => item[0]);
  return freqNames;
}
console.log(
  findDuplicateNames([{ name: "Ali" }, { name: "Sara" }, { name: "Ali" }]),
);

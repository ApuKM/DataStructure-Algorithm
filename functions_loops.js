// Problem 21: Factorial (Recursive)  [Easy]
// Description: Write a recursive function factorial(n) that returns the factorial of a non-negative integer n.
// Example:
// Input: 5  → Output: 120 (5×4×3×2×1)Input: 0  → Output: 1
// Hint: Base case: factorial(0) = 1. Recursive case: n * factorial(n-1).

function factorial(n) {
  //   recursive function is a function that calls itself within its own body to solve a problem by breaking it down into smaller, identical sub-problems
  //01: Base case
  if (n === 0 || n === 1) {
    return 1;
  }
  //02: Recursive case
  return n * factorial(n - 1);
}
// console.log(factorial(5));

// Problem 22: Fibonacci Sequence  [Easy]
// Description: Write a function fibonacci(n) that returns the nth number in the Fibonacci sequence.
// Example:
// Input: 6  → Output: 8 (0,1,1,2,3,5,8...)
// Hint: Try both iterative and recursive approaches.

//Recursive
// function fibonacci(n) {
//   //Base
//   if (n === 0) return 0;
//   if (n === 1) return 1;
//   //Recursive
//   return fibonacci(n - 1) + fibonacci(n - 2);
// }
// console.log(fibonacci(6));

//Iterative
function fibonacci(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;

  let prev = 0;
  let curr = 1;

  let i = 2;

  while (i <= n) {
    let next = prev + curr;
    prev = curr;
    curr = next;
    i++;
  }
  return curr;
}
// console.log(fibonacci(6));

// Problem 23: Create a Counter with Closure  [Medium]
// Description: Write a function makeCounter() that returns an object with increment, decrement, and getCount methods using closure.
// Example:
// const c = makeCounter();c.increment(); c.increment();c.getCount(); // 2
// Hint: Use a variable inside the outer function that inner functions can access.

function makeCounter() {
  let counter = 0;

  function increment() {
    return ++counter;
  }
  function decrement() {
    return --counter;
  }
  function getCount() {
    return counter;
  }
  return { increment, decrement, getCount };
}
const c = makeCounter();
console.log(c.decrement());

// Problem 24: Curry a Function  [Medium]
// Description: Write a function curry(fn) that converts a function of two arguments into a curried version.
// Example:
// const add = curry((a,b) => a+b);add(2)(3); // 5
// Hint: Return a function from inside a function.

function curry(fn) {
  return function (a) {
    //Function currying in JavaScript is a technique that transforms a function taking multiple arguments into a sequence of nested functions, each taking a single argument.
    return function (b) {
      return fn(a, b);
    };
  };
}
const add = curry((a, b) => a + b);
console.log(curry(add)(4)(5));

// Problem 25: Memoize a Function  [Medium]
// Description: Write a function memoize(fn) that caches the results of a function so repeated calls with the same input return the cached result.
// Example:
// const memoAdd = memoize(n => n + 10);memoAdd(5); // 15 (computed)memoAdd(5); // 15 (from cache)
// Hint: Use an object as a cache inside the outer function.

function memoize(fn) {
  const cache = {};

  return function (n) {
    if (n in cache) {
      console.log("From cahce...");
      return cache[n];
    }
    console.log("Calculating...");
    const result = fn(n);
    cache[n] = result;
    return result;
  };
}
const memoAdd = memoize((n) => n + 10);

console.log(memoAdd(5));

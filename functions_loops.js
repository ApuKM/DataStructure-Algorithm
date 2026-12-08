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
console.log(factorial(5));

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
console.log(fibonacci(6));

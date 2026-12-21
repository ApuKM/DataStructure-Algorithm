// Problem 41: Two Sum  [Easy]
// Description: Given an array of numbers and a target, write a function twoSum(arr, target) that returns the indices of the two numbers that add up to the target.
// Example:
// Input: [2, 7, 11, 15], target = 9Output: [0, 1]  (because 2 + 7 = 9)
// Hint: Use a hash map to store visited values and their indices.

//Practice
// const fruits = new Map([
//   ["apples", 500],
//   ["bananas", 300],
//   ["oranges", 200],
// ]);
// console.log(fruits.get("apples"));
// console.log(typeof fruits);
// console.log(fruits instanceof Map);

// const contacts = new Map();
// contacts.set("Jessie", { phone: "123456", address: "123 street" });
// console.log(contacts.has("Jessie"))
// console.log(contacts.get("Jessi"))
// console.log(contacts.size)

function twoSum(arr, target) {
  const map = new Map();

  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(arr[i], i);
  }
  return [];
}
// console.log(twoSum([2, 7, 11, 15], 9));

// Problem 42: Check Anagram  [Easy]
// Description: Write a function isAnagram(str1, str2) that returns true if the two strings are anagrams of each other.
// Example:
// Input: 'listen', 'silent'  → Output: trueInput: 'hello', 'world'   → Output: false
// Hint: Sort both strings and compare, or use a character frequency map.

function isAnagram(str1, str2) {
  if (str1.length !== str2.length) return false;
  const map = new Map();

  for (let char of str1) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  for (let char of str2) {
    if (!map.has(char) || map.get(char) === 0) {
      return false;
    }
    map.set(char, map.get(char) - 1);
  }
  return true;
}
// console.log(isAnagram("listen", "silent"))

// Problem 43: Find Missing Number  [Easy]
// Description: Given an array of n-1 integers from 1 to n with one number missing, write a function findMissing(arr, n) to find the missing number.
// Example:
// Input: [1,2,4,5], n=5  → Output: 3
// Hint: Use the formula: expected sum = n*(n+1)/2, then subtract actual sum.

function findMissing(arr, n) {
  const expectedSum = (n * (n + 1)) / 2;
  const arrSum = arr.reduce((acc, curr) => acc + curr, 0);
  return expectedSum - arrSum;
}
// console.log(findMissing([1, 2, 4, 5], 5));

// Problem 44: Valid Parentheses  [Medium]
// Description: Write a function isValidParentheses(str) that returns true if the string has valid, balanced parentheses, brackets, and braces.
// Example:
// Input: '()[]{}'  → Output: trueInput: '([)]'    → Output: false
// Hint: Use a stack (array). Push opening brackets, pop and compare for closing ones.

function isValidParentheses(str) {
  const stack = [];

  const pairs = {
    ")": "(",
    "}": "{",
    "]": "[",
  };

  for (const char of str) {
    if (char === "(" || char === "{" || char === "[") {
      stack.push(char);
    } else {
      const last = stack.pop();

      if (last !== pairs[char]) {
        return false;
      }
    }
  }
  return stack.length === 0;
}
console.log(isValidParentheses("()[]{}"));
console.log(isValidParentheses("([)]")); 
console.log(isValidParentheses("{[()]}"));
console.log(isValidParentheses("(((")); 

// Problem 26: Destructure and Rename  [Easy]
// Description: Given a user object, use destructuring to extract firstName, lastName, and age, renaming firstName to name.
// Example:
// const user = {firstName:'Sara', lastName:'Khan', age:25};// Extract: name='Sara', lastName='Khan', age=25
// Hint: Use: const { firstName: name, lastName, age } = user;

function destructureUser(user) {
  const { firstName: name, lastName, age } = user; //Property alias
  return `${name} ${lastName} is ${age} years old.`;
}

// const user = { firstName: "Sara", lastName: "Khan", age: 25 };
// console.log(destructureUser(user));

// Problem 27: Merge Arrays with Spread  [Easy]
// Description: Write a function mergeArrays(...arrays) that accepts any number of arrays and merges them into one using the spread operator.
// Example:
// Input: [1,2], [3,4], [5]Output: [1,2,3,4,5]
// Hint: Use rest parameters and spread inside reduce or flat.

function mergeArrays(...arrays) {
  //The rest operator simplifies the handling of variable-length arguments in functions. It allows functions to accept an indefinite number of arguments without explicitly specifying each one.
  return arrays.reduce((acc, curr) => {
    //can also use array.flat()
    return [...acc, ...curr];
  }, []);
}
console.log(mergeArrays([1, 2], [3, 4], [5]));

// Problem 28: Promise Chain  [Medium]
// Description: Write a function delay(ms) that returns a Promise that resolves after ms milliseconds. Then chain two delays: first 1 second, then 2 seconds, logging a message after each.
// Example:
// delay(1000).then(() => { console.log('1 sec'); return delay(2000); }).then(() => console.log('3 sec total'));
// Hint: Use new Promise with setTimeout inside.

function delay(ms) {
  return new Promise((resolve) => setTimeout(() => resolve(), ms));
}
delay(1000)
  .then(() => {
    console.log("1 sec");
    return delay(2000); //This helps us execute asynchronous operations sequentially.
  })
  .then(() => console.log("3 sec"));

// Problem 29: Async/Await Fetch Simulation  [Medium]
// Description: Write an async function getUserData(id) that simulates fetching user data by awaiting a Promise that resolves after 500ms with a mock user object.
// Example:
// await getUserData(1);// returns {id:1, name:'Test User'}
// Hint: Use async/await with a Promise that wraps setTimeout.

async function getUserData(id) {
  const user = await new Promise((resolve) =>
    setTimeout(() => resolve({ id, name: "Test User" })),
  );
  return user;
}
// const user = await getUserData(1);
// console.log(user);

// Problem 30: Optional Chaining & Nullish Coalescing  [Easy]
// Description: Given a nested object that may have missing properties, safely access a deeply nested value using optional chaining (?.) and provide a default using nullish coalescing (??).
// Example:
// const user = {profile: null};const city = user?.profile?.address?.city ?? 'Unknown';// Output: 'Unknown'
// Hint: Chain ?. for each level; use ?? for the fallback.

const user = { profile: null };
const city = user?.profile?.address?.city ?? "Unknown";
console.log(city);

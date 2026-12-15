// Problem 36: Safe JSON Parse  [Easy]
// Description: Write a function safeJsonParse(str) that tries to parse a JSON string and returns the parsed value, or null if parsing fails — without throwing an error.
// Example:
// safeJsonParse('{"a":1}');  // {a: 1}safeJsonParse('bad json'); // null
// Hint: Use try/catch inside the function.

function safeJsonParse(str) {
  try {
    const obj = JSON.parse(str);
    return obj;
  } catch (error) {
    return null;
  }
}

// console.log(safeJsonParse("bad json"));

// Problem 37: Retry a Promise  [Medium]
// Description: Write a function retry(fn, times) that calls an async function fn up to times times, retrying if it throws an error. Resolves on first success, rejects after all attempts fail.
// Example:
// await retry(unstableFetch, 3);// Tries up to 3 times before failing
// Hint: Use a loop with try/catch; only throw after all retries are exhausted.

async function retry(fn, times) {
  let lastError;

  for (let i = 0; i < times; i++) {
    try {
      const result = await fn();
      return result;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

async function unstableFetch() {
  console.log("Trying");

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        reject(new Error("Request failed!"));
      } else {
        resolve("Data fetched successfully!");
      }
    }, 700);
  });
}

async function main() {
  try {
    const result = await retry(unstableFetch, 3);
    console.log(result);
  } catch (error) {
    console.log("All atempts failed:", error.message);
  }
}
main();

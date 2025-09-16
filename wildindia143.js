// Step 1: Create an array of size 7
let greetings = new Array(7);

// Step 2: Fill all slots with "Hello"
greetings.fill("Hello");

// Step 3: Log the array
console.log("Task 1:", greetings);

// Output

Task 1: [ 'Hello', 'Hello', 'Hello', 'Hello', 'Hello', 'Hello', 'Hello' ]

// Fill part of the array (e.g., first 3 elements) with "Hi"
greetings.fill("Hi", 0, 3);

// Log the updated array
console.log("Task 2:", greetings);

// Output

Task 2: [ 'Hi', 'Hi', 'Hi', 'Hello', 'Hello', 'Hello', 'Hello' ]

// Step 1: Create a new array of size 5
let numbers = new Array(5);

// Step 2: Use a for loop to assign index * 10
for (let i = 0; i < numbers.length; i++) {
  numbers[i] = i * 10;
}

// Step 3: Log the result
console.log("Task 3:", numbers);

// Output

Task 3: [ 0, 10, 20, 30, 40 ]


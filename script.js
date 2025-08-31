// String Manipulation Functions

// Reverse a String

function reverseString(str) {
    return str.split("").reverse().join("")
}

console.log(reverseString("hello")); // "olleh"

// Count Characters

function countCharacters(str) {
    return str.length;
}

console.log(countCharacters("hello")); // 5

// Capitalize Words

function capitalizeWords(sentense) {
    return sentense
        .split("")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join("");
}

console.log(capitalizeWords("i love coding")); // "I love Coding"

// Array Functions

// Find Maximum and Minimum

function findMax(arr) {
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}

console.log(findMax([3, 7, 1, 9])); // 9
console.log(findMin([3, 7, 1, 9])); // 1

// Sum of Array

function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([1, 2, 3, 4])); // 10

// Filter Array

function filterArray(arr) {
    return arr.filter(num => num % 2 === 0);
}

console.log(filterArray([1, 2, 3, 4, 5, 6])); // [2,4,6]

// Mathematical Functions

// Factorial

function factorial(n) {
    if (n === 0) return 1;
    return n * factorial(n - 1);
}

console.log(factorial(5)); // 120

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true
}

console.log(isPrime(7)); // true
console.log(isPrime(10)); // false

// Fibonacci Sequence

function fibonacci(n) {
    let seq = [0, 1];
    for (let i = 2; i < n; i++) {
        seq.push(seq[i - 1] + seq[i - 2]);
    }
    return seq.slice(0, n);
}

console.log(fibonacci(8)); // [0,1,1,2,3,5,8,13]


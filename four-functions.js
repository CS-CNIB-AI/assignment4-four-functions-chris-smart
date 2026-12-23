// Chris Smart
// Assignment 4: JavaScript Function Practice
// See explanatory comments throughout this file.

// Function 1: Find the maximum of three numbers.
function calculateMax(num1, num2, num3) {
    // Initially assume the first number is the largest.
    let maximum = num1;
    // Replace maximum with num2's value whenever it is larger.
    if (num2 > maximum) {
        maximum = num2;
    }
    // Perform the same operation but with num3.
    if (num3 > maximum) {
        maximum = num3;
    }
    return maximum;
}

// Function 2: Find the minimum of three numbers.
// Same logic as the first function, but checking for minimum value.
function calculateMin(num1, num2, num3) {
    // Assume the first number is smallest.
    let minimum = num1;
    // Now, do the same two comparison operations to update minimum whenever a smaller number is found.
    if (num2 < minimum) {
        minimum = num2;
    }
    if (num3 < minimum) {
        minimum = num3;
    }
    return minimum;
}

// Function 3: Add the appropriate article before a word.
// Checks index 0, uses constant for first letter, converts it to lower case with .toLowerCase, 
// if statement and OR operator (||) check for a OR e OR i OR o OR u, else no vowel.
function addArticle(word) {
    // Remember: Index 0 accesses the first character of the word.
    // Convert only that character to lowercase since computers treat upper- and lower-case letters uniquely.
    const firstLetter = word[0].toLowerCase();
    // Check whether the first letter is an English vowel using OR operator.
        if (firstLetter === "a" ||
        firstLetter === "e" ||
        firstLetter === "i" ||
        firstLetter === "o" ||
        firstLetter === "u") {
        return "an " + word;
    } else {
        return "a " + word;
    }
}

// Function 4: Count occurrences of a specified letter.
function checkForCharacter(text, letter) {
    // Remember to start at zero because no matches have been found yet.
    let count = 0;
    // For loop to check every character, from index 0 to length minus 1.
    for (let i = 0; i < text.length; i++) {
        // Remember, strict equality, triple equals, compares characters including their case.
        if (text[i] === letter) {
            count++;
        }
    }
    return count;
}

// Testing Function 1:
console.log("Function 1: calculateMax");
// Suggested Tests:
console.log("Test 1 - Expected: 31, Actual:", calculateMax(13, 31, 26));
console.log("Test 2 - Expected: 8, Actual:", calculateMax(8, 3, 5));
console.log("Test 3 - Expected: 12, Actual:", calculateMax(4, 6, 12));
console.log("Test 4 - Expected: 7, Actual:", calculateMax(7, 7, 2));
console.log("Test 5 - Expected: -3, Actual:", calculateMax(-8, -3, -6));
// Test for all three numbers being equal:
console.log("Test 6 - Expected: 5, Actual:", calculateMax(5, 5, 5));
// Extra Tests.
// Test for last two numbers being equal:
console.log("Test 7 - Expected: 9, Actual:", calculateMax(2, 9, 9));
// What if the answer is 0?
console.log("Test 8 - Expected: 0, Actual:", calculateMax(-5, 0, -2));

// Tests for Function 2: calculateMin
console.log("Function 2: calculateMin");
// Suggested Tests:
console.log("Test 1 - Expected: 13, Actual:", calculateMin(13, 31, 26));
console.log("Test 2 - Expected: 3, Actual:", calculateMin(8, 3, 5));
console.log("Test 3 - Expected: 2, Actual:", calculateMin(4, 6, 2));
console.log("Test 4 - Expected: 2, Actual:", calculateMin(7, 7, 2));
console.log("Test 5 - Expected: -8, Actual:", calculateMin(-8, -3, -6));
// Extra Tests:
// What If All Values Are Equal:
console.log("Test 6 - Expected: 5, Actual:", calculateMin(5, 5, 5));
// First Two Values Equal:
console.log("Test 7 - Expected: 2, Actual:", calculateMin(2, 2, 9));
// Last Two Values Equal:
console.log("Test 8 - Expected: 2, Actual:", calculateMin(9, 2, 2));

// Tests for Function 3: addArticle
console.log("Function 3: addArticle");
// Suggested Tests:
console.log("Test 1 - Expected: an egg, Actual:", addArticle("egg"));
console.log("Test 2 - Expected: a car, Actual:", addArticle("car"));
console.log("Test 3 - Expected: an Apple, Actual:", addArticle("Apple"));
console.log("Test 4 - Expected: a Book, Actual:", addArticle("Book"));
console.log("Test 5 - Expected: an umbrella, Actual:", addArticle("umbrella"));
// Extra Tests:
// Test for vowel "i":
console.log("Test 6 - Expected: an Iraqi, Actual:", addArticle("Iraqi"));
// Test for vowel "o":
console.log("Test 7 - Expected: an orange, Actual:", addArticle("orange"));
// Test to make sure pronunciation is being ignored.
// We should not hear "a university".
console.log("Test 8 - Expected: an university, Actual:", addArticle("university"));

// Tests for Function 4: checkForCharacter
console.log("Function 4: checkForCharacter");
// Suggested Tests:
console.log("Test 1 - Expected: 4, Actual:", checkForCharacter("mississippi", "s"));
console.log("Test 2 - Expected: 3, Actual:", checkForCharacter("banana", "a"));
console.log("Test 3 - Expected: 0, Actual:", checkForCharacter("hello", "z"));
console.log("Test 4 - Expected: 2, Actual:", checkForCharacter("Apple", "p"));
// Case sensitivity check:
console.log("Test 5 - Expected: 1, Actual:", checkForCharacter("AaA", "a"));
// Empty Word Test:
console.log("Test 6 - Expected: 0, Actual:", checkForCharacter("", "a"));
// Additional Test for upper-case A:
console.log("Test 7 - Expected: 2, Actual:", checkForCharacter("AaA", "A"));
// What if the word is just one letter long?
console.log("Test 8 - Expected: 1, Actual:", checkForCharacter("a", "a"));

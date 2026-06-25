/**
 * Assignment: Product Match Condition
 * Focus: Problem-solving, error-handling, and Git branching
 */

const readline = require('readline');

// Set up interface for user input in Node.js terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const integers = [];

console.log("Enter integers one by one. Enter 'q' or 'Q' to quit and evaluate.");

function askQuestion() {
    rl.question("Enter an integer (or q to quit): ", (input) => {
        const trimmedInput = input.trim();

        // Check if the user wants to quit (handles 'q' and 'Q')
        if (trimmedInput.toLowerCase() === 'q') {
            evaluateCondition();
            rl.close();
            return;
        }

        // Error Handling: Check if the input is a valid integer
        // Regex ensures it accepts positive/negative whole numbers, but rejects decimals and text
        const isInteger = /^-?\d+$/.test(trimmedInput);

        if (!isInteger) {
            console.log("❌ Error: Invalid input. Please enter a valid whole integer or 'q' to quit.");
            askQuestion(); // Re-prompt the user
        } else {
            // Echo the integer back to the user as requested by the prompt
            const num = parseInt(trimmedInput, 10);
            console.log(`-> Echo: You entered ${num}`);
            integers.push(num);
            askQuestion(); // Continue gathering numbers
        }
    });
}

function evaluateCondition() {
    console.log("\n--- Evaluation Results ---");
    console.log(`Total integers entered: [${integers.join(', ')}]`);

    // Case 1 Check: User enters two or less integers
    if (integers.length < 3) {
        console.log("Condition was not met (At least 3 integers are required to evaluate a product match).");
        return;
    }

    let conditionMet = false;

    // Mathematical Algorithm: Triple loop to find if A * B = C
    // We use distinct indices so we aren't multiplying an element by itself at the same index
    for (let i = 0; i < integers.length; i++) {
        for (let j = 0; j < integers.length; j++) {
            if (i === j) continue; // Skip multiplying the exact same element copy
            
            for (let k = 0; k < integers.length; k++) {
                if (k === i || k === j) continue; // Ensure the result is a distinct third slot

                if (integers[i] * integers[j] === integers[k]) {
                    console.log(`🎉 Condition is met: ${integers[i]} x ${integers[j]} = ${integers[k]}`);
                    conditionMet = true;
                    return; // Stop processing as soon as we find a match
                }
            }
        }
    }

    // Case 3 Check: Condition is not met
    if (!conditionMet) {
        console.log("Condition was not met");
    }
}

// Start the program loop
askQuestion();
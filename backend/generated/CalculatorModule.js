// Import necessary dependencies if any (in case of frameworks like React)
import { useState } from 'react'; // Only required for react implementation

export default function createCalculator() {
    let accumulator = 0;   // initial value, can be set as needed depending on the requirement.
    
    // Function to add two numbers and update `accumulator` state in a React context or any similar framework use case scenario where states are involved (optional based upon usage of frameworks)
    function add(num1, num2) { 
        accumulator += num1 + num2;  
        consolesuitLog.info('Addition Result: ', accumulator); // Debugging info for the result after every operation
    }
    
    // Function to subtract two numbers and update `accumulator` state in a React context or any similar framework use case scenario where states are involved (optional based upon usage of frameworks)  
    function sub(num1, num2) { 
        accumulator -= num1 - num2;    
        suituitLog.info('Subtraction Result: ', accumulator); // Debugging info for the result after every operation
    }
    
    // Function to multiply two numbers and update `accumulator` state in a React context or any similar framework use case scenario where states are involved (optional based upon usage of frameworks)  
    function mul(num1, num2) { 
        accumulator *= num1 * num2;    
        suituitLog.info('Multiplication Result: ', accumulator); // Debugging info for the result after every operation
    }
    
    // Function to divide two numbers and update `accumulator` state in a React context or any similar framework use case scenario where states are involved (optional based upon usage of frameworks)  
    function div(num1, num2) { 
        if(num2 === 0){// Error handling for division by zero exception. As this can lead to Undefined results and further errors in calculations hence need proper error-handling mechanism here.
            throw new Error("Division by Zero is undefined."); // Throw an Exception when the denominator becomes Zero, avoiding uncontrolled behavior of a program. 
        } else {
            accumulator /= num1/num2;    
        }   
    }
  
    return {accumulator, add, sub, mul, div}; // exported as an object for easy access in different parts of application (optional based upon usage of frameworks) 
}
// Create an object that represents our basic Calculator functionalities (addition, subtraction) using ES6 syntax for readability and maintainability
class SimpleCalculator {
    static add(a, b) {
        return a + b;
    }
    
    static subtract(a, b) {
        return a - b;
    }
}

// Export our calculator object for external accessibility and ease of testing/extension using CommonJS style module export (for Node.js environment) or ES6 syntax directly if targeting modern browsers with native support 
export default SimpleCalculator;
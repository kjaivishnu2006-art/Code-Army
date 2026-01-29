// Simple addition function
function add(a, b) {
    return a + b;
}

// Example usage
console.log("Code Army - Addition Calculator");
console.log("5 + 3 =", add(5, 3));
console.log("10 + 20 =", add(10, 20));

// Export for use in other modules (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = add;
}

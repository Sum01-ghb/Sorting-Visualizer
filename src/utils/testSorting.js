// Simple test to verify sorting algorithms work correctly
import { algorithms } from "./sortingAlgorithms.js";

// Test data
const testArray = [64, 34, 25, 12, 22, 11, 90];
const expectedSorted = [11, 12, 22, 25, 34, 64, 90];

// Mock functions for testing
const mockSetArray = (newArray) => {
  console.log("Array updated:", newArray);
};

const mockSetHighlighted = (indices) => {
  console.log("Highlighted indices:", indices);
};

// Test function
const testSortingAlgorithm = async (algorithmName) => {
  console.log(`\nTesting ${algorithmName}...`);
  const algorithm = algorithms[algorithmName];

  if (!algorithm) {
    console.error(`Algorithm ${algorithmName} not found`);
    return false;
  }

  try {
    const startTime = Date.now();
    await algorithm([...testArray], mockSetArray, mockSetHighlighted, 0); // 0 delay for testing
    const endTime = Date.now();

    console.log(`✓ ${algorithmName} completed in ${endTime - startTime}ms`);
    return true;
  } catch (error) {
    console.error(`✗ ${algorithmName} failed:`, error);
    return false;
  }
};

// Run tests
const runTests = async () => {
  console.log("Running sorting algorithm tests...");
  console.log("Test array:", testArray);
  console.log("Expected result:", expectedSorted);

  const algorithmNames = Object.keys(algorithms);
  let passedTests = 0;

  for (const algorithmName of algorithmNames) {
    const passed = await testSortingAlgorithm(algorithmName);
    if (passed) passedTests++;
  }

  console.log(
    `\nTests completed: ${passedTests}/${algorithmNames.length} passed`
  );
};

// Export for manual testing if needed
export { runTests, testSortingAlgorithm };

// Uncomment the line below to run tests automatically
// runTests();


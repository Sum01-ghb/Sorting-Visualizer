// Utility function to add delay for visualization
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Bubble Sort
export const bubbleSort = async (
  arr,
  setArray,
  setHighlighted,
  setOperationType,
  speed
) => {
  const array = [...arr];
  const n = array.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Highlight the two elements being compared
      setOperationType("compare");
      setHighlighted([j, j + 1]);
      await delay(speed);

      if (array[j] > array[j + 1]) {
        // Show swapping operation
        setOperationType("swap");
        setHighlighted([j, j + 1]);
        await delay(speed / 2);

        // Swap elements
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        setArray([...array]);
        await delay(speed);
      }
    }
    // Mark the last element as sorted
    setOperationType("sorted");
    setHighlighted([n - 1 - i]);
    await delay(speed / 2);
  }

  // Mark all elements as sorted
  setOperationType("sorted");
  setHighlighted([...Array(n).keys()]);
  await delay(speed);
  setHighlighted([]);
};

// Selection Sort
export const selectionSort = async (
  arr,
  setArray,
  setHighlighted,
  setOperationType,
  speed
) => {
  const array = [...arr];
  const n = array.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    // Find the minimum element in the remaining array
    for (let j = i + 1; j < n; j++) {
      setOperationType("compare");
      setHighlighted([minIdx, j]);
      await delay(speed);

      if (array[j] < array[minIdx]) {
        minIdx = j;
        setOperationType("compare");
        setHighlighted([minIdx, j]);
        await delay(speed / 2);
      }
    }

    // Swap the found minimum element with the first element
    if (minIdx !== i) {
      setOperationType("swap");
      setHighlighted([i, minIdx]);
      await delay(speed / 2);

      [array[i], array[minIdx]] = [array[minIdx], array[i]];
      setArray([...array]);
      await delay(speed);
    }

    // Mark the element as sorted
    setOperationType("sorted");
    setHighlighted([i]);
    await delay(speed / 2);
  }

  // Mark the last element as sorted
  setOperationType("sorted");
  setHighlighted([n - 1]);
  await delay(speed);
  setHighlighted([]);
};

// Insertion Sort
export const insertionSort = async (
  arr,
  setArray,
  setHighlighted,
  setOperationType,
  speed
) => {
  const array = [...arr];
  const n = array.length;

  for (let i = 1; i < n; i++) {
    let key = array[i];
    let j = i - 1;

    // Highlight the element being inserted
    setOperationType("compare");
    setHighlighted([i]);
    await delay(speed);

    // Move elements greater than key one position ahead
    while (j >= 0 && array[j] > key) {
      setOperationType("compare");
      setHighlighted([j, j + 1]);
      await delay(speed);

      setOperationType("swap");
      setHighlighted([j, j + 1]);
      await delay(speed / 2);

      array[j + 1] = array[j];
      setArray([...array]);
      await delay(speed);
      j--;
    }

    setOperationType("swap");
    setHighlighted([j + 1]);
    await delay(speed / 2);

    array[j + 1] = key;
    setArray([...array]);
    await delay(speed);
  }

  // Mark all elements as sorted
  setOperationType("sorted");
  setHighlighted([...Array(n).keys()]);
  await delay(speed);
  setHighlighted([]);
};

// Merge Sort
export const mergeSort = async (
  arr,
  setArray,
  setHighlighted,
  setOperationType,
  speed
) => {
  const array = [...arr];

  const merge = async (arr, left, mid, right) => {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    let i = 0,
      j = 0,
      k = left;

    while (i < leftArr.length && j < rightArr.length) {
      setOperationType("compare");
      setHighlighted([left + i, mid + 1 + j]);
      await delay(speed);

      if (leftArr[i] <= rightArr[j]) {
        setOperationType("swap");
        setHighlighted([k, left + i]);
        await delay(speed / 2);
        arr[k] = leftArr[i];
        i++;
      } else {
        setOperationType("swap");
        setHighlighted([k, mid + 1 + j]);
        await delay(speed / 2);
        arr[k] = rightArr[j];
        j++;
      }
      setArray([...arr]);
      await delay(speed);
      k++;
    }

    while (i < leftArr.length) {
      setOperationType("swap");
      setHighlighted([k, left + i]);
      await delay(speed / 2);
      arr[k] = leftArr[i];
      setArray([...arr]);
      await delay(speed);
      i++;
      k++;
    }

    while (j < rightArr.length) {
      setOperationType("swap");
      setHighlighted([k, mid + 1 + j]);
      await delay(speed / 2);
      arr[k] = rightArr[j];
      setArray([...arr]);
      await delay(speed);
      j++;
      k++;
    }
  };

  const mergeSortHelper = async (arr, left, right) => {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      await mergeSortHelper(arr, left, mid);
      await mergeSortHelper(arr, mid + 1, right);
      await merge(arr, left, mid, right);
    }
  };

  await mergeSortHelper(array, 0, array.length - 1);

  // Mark all elements as sorted
  setOperationType("sorted");
  setHighlighted([...Array(array.length).keys()]);
  await delay(speed);
  setHighlighted([]);
};

// Quick Sort
export const quickSort = async (
  arr,
  setArray,
  setHighlighted,
  setOperationType,
  speed
) => {
  const array = [...arr];

  const partition = async (arr, low, high) => {
    const pivot = arr[high];
    let i = low - 1;

    // Highlight pivot
    setOperationType("pivot");
    setHighlighted([high]);
    await delay(speed);

    for (let j = low; j < high; j++) {
      setOperationType("compare");
      setHighlighted([j, high]);
      await delay(speed);

      if (arr[j] < pivot) {
        i++;
        setOperationType("swap");
        setHighlighted([i, j]);
        await delay(speed / 2);
        [arr[i], arr[j]] = [arr[j], arr[i]];
        setArray([...arr]);
        await delay(speed);
      }
    }

    setOperationType("swap");
    setHighlighted([i + 1, high]);
    await delay(speed / 2);
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    setArray([...arr]);
    await delay(speed);
    return i + 1;
  };

  const quickSortHelper = async (arr, low, high) => {
    if (low < high) {
      const pivotIndex = await partition(arr, low, high);
      await quickSortHelper(arr, low, pivotIndex - 1);
      await quickSortHelper(arr, pivotIndex + 1, high);
    }
  };

  await quickSortHelper(array, 0, array.length - 1);

  // Mark all elements as sorted
  setOperationType("sorted");
  setHighlighted([...Array(array.length).keys()]);
  await delay(speed);
  setHighlighted([]);
};

// Algorithm mapping
export const algorithms = {
  "Bubble Sort": bubbleSort,
  "Selection Sort": selectionSort,
  "Insertion Sort": insertionSort,
  "Merge Sort": mergeSort,
  "Quick Sort": quickSort,
};

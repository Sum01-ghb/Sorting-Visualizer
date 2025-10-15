import { useState } from "react";
import ArrayBars from "./components/ArrayBars.jsx";
import Controls from "./components/Controls.jsx";
import Header from "./components/Header.jsx";
import SortSelector from "./components/SortSelector.jsx";
import { algorithms } from "./utils/sortingAlgorithms.js";

const App = () => {
  const [array, setArray] = useState([]);
  const [highlighted, setHighlighted] = useState([]);
  const [operationType, setOperationType] = useState("compare");
  const [speed, setSpeed] = useState(800);
  const [selectedAlgo, setSelectedAlgo] = useState("Bubble Sort");
  const [size, setSize] = useState(5);
  const [isSorting, setIsSorting] = useState(false);

  const generateArray = () => {
    if (isSorting) return; // Prevent generating new array while sorting
    setHighlighted([]); // Clear any highlights first
    setOperationType("compare"); // Reset operation type
    const arr = Array.from(
      { length: size },
      () => Math.floor(Math.random() * 100) + 10
    );
    setArray(arr);
  };

  const handleSort = async () => {
    if (array.length === 0 || isSorting) return;

    setIsSorting(true);
    setHighlighted([]);
    setOperationType("compare");

    try {
      const sortFunction = algorithms[selectedAlgo];
      if (sortFunction) {
        await sortFunction(
          array,
          setArray,
          setHighlighted,
          setOperationType,
          speed
        );
      }
    } catch (error) {
      console.error("Sorting error:", error);
    } finally {
      setIsSorting(false);
      setOperationType("compare");
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-50">
      <Header />
      <SortSelector
        selectedAlgo={selectedAlgo}
        setSelectedAlgo={setSelectedAlgo}
        isSorting={isSorting}
      />
      <Controls
        onGenerate={generateArray}
        onSort={handleSort}
        onSpeedChange={setSpeed}
        onSizeChange={setSize}
        size={size}
        speed={speed}
        isSorting={isSorting}
      />
      {array.length === 0 ? (
        <div className="flex items-center justify-center h-[28rem] text-gray-500 text-lg">
          Click "Generate Array" to start visualizing sorting algorithms
        </div>
      ) : (
        <ArrayBars
          array={array}
          highlighted={highlighted}
          operationType={operationType}
        />
      )}
    </div>
  );
};

export default App;

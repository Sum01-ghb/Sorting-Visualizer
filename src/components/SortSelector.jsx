const algorithms = [
  "Bubble Sort",
  "Selection Sort",
  "Insertion Sort",
  "Merge Sort",
  "Quick Sort",
];

const SortSelector = ({ selectedAlgo, setSelectedAlgo, isSorting }) => {
  return (
    <div className="flex gap-4 p-4">
      {algorithms.map((algo) => (
        <button
          key={algo}
          onClick={() => !isSorting && setSelectedAlgo(algo)}
          disabled={isSorting}
          className={`px-4 py-2 rounded font-medium transition-colors ${
            isSorting ? "cursor-not-allowed opacity-50" : "cursor-pointer"
          } ${
            selectedAlgo === algo
              ? "bg-blue-600 text-white shadow-md"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          {algo}
        </button>
      ))}
    </div>
  );
};

export default SortSelector;

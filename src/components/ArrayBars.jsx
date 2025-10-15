const ArrayBars = ({ array, highlighted, operationType = "compare" }) => {
  const getBarColor = (idx) => {
    if (highlighted.includes(idx)) {
      // Different colors for different operations
      switch (operationType) {
        case "compare":
          return "bg-yellow-500"; // Yellow for comparing
        case "swap":
          return "bg-red-500"; // Red for swapping
        case "sorted":
          return "bg-green-500"; // Green for sorted elements
        case "pivot":
          return "bg-purple-500"; // Purple for pivot in quicksort
        default:
          return "bg-yellow-500";
      }
    }
    return "bg-blue-500"; // Default blue for normal elements
  };

  return (
    <div className="flex items-end justify-center h-[28rem] gap-2 p-4 w-full">
      {array.map((value, idx) => (
        <div key={idx} className="flex flex-col items-center">
          <div
            className={`flex items-end justify-center text-white font-semibold rounded-t transition-colors duration-200
              ${getBarColor(idx)}`}
            style={{
              height: `${value * 3}px`,
              width: "2rem",
            }}
          >
            <span className="pb-1 text-xs">{value}</span>
          </div>
          <span className="mt-1 text-sm font-medium text-gray-600">{idx}</span>
        </div>
      ))}
    </div>
  );
};
export default ArrayBars;

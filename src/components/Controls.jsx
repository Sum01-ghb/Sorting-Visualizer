import React, { useState } from "react";

const Controls = ({
  onGenerate,
  onSort,
  onSpeedChange,
  onSizeChange,
  size,
  speed,
  isSorting,
}) => {
  const [inputValue, setInputValue] = useState(size);
  const [error, setError] = useState("");

  const handleSizeChange = (e) => {
    const val = Number(e.target.value);
    setInputValue(val);

    if (val < 2 || val > 10) {
      setError("Size must be between 2 and 10");
    } else {
      setError("");
      onSizeChange(val);
    }
  };

  const isGenerateDisabled = !!error || isSorting;
  const isSortDisabled = isSorting;

  return (
    <div className="flex flex-wrap gap-4 justify-center p-4 bg-gray-100 shadow-sm w-full">
      <button
        onClick={onGenerate}
        disabled={isGenerateDisabled}
        className={`px-4 py-2 rounded text-white cursor-pointer ${
          isGenerateDisabled
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700"
        }`}
      >
        Generate Array
      </button>
      <button
        onClick={onSort}
        disabled={isSortDisabled}
        className={`px-4 py-2 rounded-3xl cursor-pointer ${
          isSortDisabled
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        } text-white`}
      >
        {isSorting ? "Sorting..." : "Sort"}
      </button>

      <div className="flex items-center gap-2">
        <label className="font-medium">Speed:</label>
        <input
          type="range"
          min="100"
          max="2000"
          step="100"
          disabled={isSorting}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className={isSorting ? "opacity-50 cursor-not-allowed" : ""}
        />
        <span className="text-sm text-gray-600 min-w-[4rem]">{speed}ms</span>
      </div>

      <div className="flex flex-col items-center">
        <div className="flex items-center gap-2">
          <label className="font-medium">Size:</label>
          <input
            type="number"
            min={2}
            max={10}
            value={inputValue}
            onChange={handleSizeChange}
            disabled={isSorting}
            className={`w-16 px-2 py-1 border rounded text-center ${
              isSorting ? "opacity-50 cursor-not-allowed" : ""
            }`}
          />
        </div>
        {error && <span className="text-red-600 text-sm mt-1">{error}</span>}
      </div>
    </div>
  );
};

export default Controls;

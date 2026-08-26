"use client";

import { useState } from "react";

export const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="mt-6 p-6 bg-white rounded-2xl shadow-md border border-gray-100 text-center max-w-sm w-full">
      <h2 className="text-lg font-bold text-gray-800 mb-3">
        Interactive Counter Feature
      </h2>
      <p className="text-3xl font-black text-blue-600 mb-4">{count}</p>
      <div className="flex justify-center gap-3">
        <button
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-medium transition-colors cursor-pointer"
        >
          Decrease
        </button>
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors cursor-pointer"
        >
          Increase
        </button>
      </div>
    </div>
  );
};

// src/components/RandomNumber.tsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "./store";
import { addRandomNumber } from "./randomSlice";

const RandomNumber: React.FC = () => {
  const numbers = useSelector((state: RootState) => state.random.numbers);
  const dispatch = useDispatch<AppDispatch>();

  const handleGenerate = () => {
    const random = Math.floor(Math.random() * 100); // số ngẫu nhiên từ 0–99
    dispatch(addRandomNumber(random));
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      <div className="text-lg font-bold">[{numbers.join(", ")}]</div>
      <button
        onClick={handleGenerate}
        className="px-4 py-2 border border-gray-500 rounded hover:bg-gray-200"
      >
        Generate Random Number
      </button>
    </div>
  );
};

export default RandomNumber;

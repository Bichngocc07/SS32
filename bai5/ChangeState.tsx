// src/components/ChangeState.tsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "./companySlice";
import { changeCompany } from "./companySlice";

const ChangeState: React.FC = () => {
  const company = useSelector((state: RootState) => state.company.name);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      <h1 className="text-2xl font-bold">{company}</h1>
      <button
        onClick={() => dispatch(changeCompany())}
        className="px-4 py-2 border border-gray-500 rounded hover:bg-gray-200"
      >
        Change state
      </button>
    </div>
  );
};

export default ChangeState;

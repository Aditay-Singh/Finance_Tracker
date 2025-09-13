import React, { useState } from "react";
import { useFinancialRecords } from "../Contexts/financial_record";

export const FinancialRecordForm = () => {
  const { addRecord } = useFinancialRecords();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    addRecord({ title, amount: parseFloat(amount) });
    setTitle("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-white">
      <div>
        <label className="block font-semibold mb-1">Title:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 rounded bg-white/20 text-white 
                     border border-white/30 focus:outline-none 
                     focus:ring-2 focus:ring-purple-400"
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Amount:</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-2 rounded bg-white/20 text-white 
                     border border-white/30 focus:outline-none 
                     focus:ring-2 focus:ring-purple-400"
        />
      </div>

      <button
        type="submit"
        className="text-white bg-gradient-to-br from-green-400 to-blue-600 
                   hover:bg-gradient-to-bl focus:ring-4 focus:outline-none 
                   focus:ring-green-200 dark:focus:ring-green-800 
                   font-medium rounded-lg text-sm px-5 py-2.5 text-center"
      >
        Add Record
      </button>
    </form>
  );
};

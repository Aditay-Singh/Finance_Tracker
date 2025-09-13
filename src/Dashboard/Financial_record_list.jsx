import React from "react";
import { useFinancialRecords } from "../Contexts/financial_record";

export const FinancialRecordList = () => {
  const { records, deleteRecord } = useFinancialRecords();

  return (
    <div className="space-y-4">
      {records.map((record) => (
        <div
          key={record.id}
          className="flex items-center justify-between p-4 bg-black/20 rounded-lg"
        >
          <div className="text-white font-semibold text-lg">
            {record.title}
          </div>
          <div className="text-white font-semibold text-lg">
            ${record.amount}
          </div>
          <div className="flex gap-4">
            {/* Edit Icon */}
            <lord-icon
              src="https://cdn.lordicon.com/exymduqj.json"
              trigger="hover"
              stroke="bold"
              style={{ width: "40px", height: "40px", cursor: "pointer" }}
            ></lord-icon>

            {/* Delete Icon */}
            <lord-icon
              src="https://cdn.lordicon.com/jzinekkv.json"
              trigger="hover"
              stroke="bold"
              style={{ width: "40px", height: "40px", cursor: "pointer" }}
              onClick={() => deleteRecord(record.id)}
            ></lord-icon>
          </div>
        </div>
      ))}
    </div>
  );
};

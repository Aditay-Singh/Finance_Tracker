import React, { useState, useEffect } from "react";
import { useFinancialRecords } from "../Contexts/financial_record";
import { toast } from "react-toastify";

export const Dashboard = () => {
  const {
    records,
    addRecord,
    updateRecord,
    deleteRecord,
    setEditRecord,
    editRecordId,
  } = useFinancialRecords();

  const [formData, setFormData] = useState({ title: "", amount: "" });

  useEffect(() => {
    if (editRecordId) {
      const recordToEdit = records.find((r) => r._id === editRecordId);
      if (recordToEdit) {
        setFormData({ title: recordToEdit.title, amount: recordToEdit.amount });
      }
    }
  }, [editRecordId, records]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editRecordId) {
        // Update existing record
        await updateRecord(editRecordId, {
          ...formData,
          amount: parseFloat(formData.amount),
        });
        toast.success("Record updated successfully!");
      } else {
        // Add new record
        await addRecord({
          ...formData,
          amount: parseFloat(formData.amount),
        });
        toast.success("Record added successfully!");
      }
      setFormData({ title: "", amount: "" }); // Reset form
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteRecord(id);
      toast.success("Record deleted successfully!");
    } catch (err) {
      toast.error("Failed to delete record");
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Total Balance */}
      <div className="bg-gradient-to-r from-green-400/30 to-blue-600/30 
                      backdrop-blur-xl border border-white/20 rounded-2xl 
                      p-6 shadow-lg text-center">
        <h2 className="text-2xl font-bold text-white">Total Balance</h2>
        <p className="text-3xl font-extrabold text-green-300 mt-2">
          ${records.reduce((sum, r) => sum + r.amount, 0)}
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="flex gap-3 flex-wrap items-center bg-white/10 
                   backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-md"
      >
        <input
          type="text"
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="flex-1 p-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />
        <input
          type="number"
          placeholder="Amount"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          className="w-32 p-2 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />
        <button
          type="submit"
          className="px-5 py-2 bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 rounded-lg text-white font-medium shadow-md"
        >
          {editRecordId ? "Update" : "Add"}
        </button>
      </form>

      {/* Records List */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {records.map((record) => (
          <div
            key={record._id}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-5 shadow-lg hover:scale-[1.02] hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              <p className="font-bold text-lg text-white">{record.title}</p>
              <p className="text-green-300 text-xl mt-1">${record.amount}</p>
            </div>

            <div className="flex gap-3 mt-4 justify-end">
              {/* Edit */}
              <lord-icon
                src="https://cdn.lordicon.com/exymduqj.json"
                trigger="hover"
                stroke="bold"
                style={{ width: "35px", height: "35px", cursor: "pointer" }}
                onClick={() => setEditRecord(record)}
              ></lord-icon>

              {/* Update */}
              <lord-icon
                src="https://cdn.lordicon.com/eaegfqtv.json"
                trigger="hover"
                stroke="bold"
                style={{ width: "35px", height: "35px", cursor: "pointer" }}
                onClick={handleSubmit}
              ></lord-icon>

              {/* Delete */}
              <lord-icon
                src="https://cdn.lordicon.com/jzinekkv.json"
                trigger="hover"
                stroke="bold"
                style={{ width: "35px", height: "35px", cursor: "pointer" }}
                onClick={() => handleDelete(record._id)}
              ></lord-icon>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

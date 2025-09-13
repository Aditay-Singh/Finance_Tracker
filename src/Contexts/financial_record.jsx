import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const FinancialRecordsContext = createContext();

export const FinancialRecordsProvider = ({ children }) => {
  const [records, setRecords] = useState([]);
  const [editRecordId, setEditRecordId] = useState(null);

  const API_URL = "http://localhost:3001/financial-records";

  // Fetch all records from backend
  const fetchRecords = async () => {
    try {
      const response = await axios.get(API_URL);
      setRecords(response.data); // update frontend state
    } catch (err) {
      toast.error("Failed to fetch records from server");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  // Add a new record
  const addRecord = async (record) => {
    try {
      const response = await axios.post(API_URL, record);
      setRecords((prev) => [...prev, response.data]); // update frontend
      toast.success("Record added successfully!");
      setEditRecordId(null);
    } catch (err) {
      toast.error("Failed to add record");
      console.error(err);
    }
  };

  // Update an existing record
  const updateRecord = async (id, updatedRecord) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, updatedRecord);
      setRecords((prev) =>
        prev.map((r) => (r._id === id ? response.data : r))
      ); // update frontend
      toast.success("Record updated successfully!");
      setEditRecordId(null);
    } catch (err) {
      toast.error("Failed to update record");
      console.error(err);
    }
  };

  // Delete a record
  const deleteRecord = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setRecords((prev) => prev.filter((r) => r._id !== id)); // update frontend
      toast.success("Record deleted successfully!");
      if (editRecordId === id) setEditRecordId(null);
    } catch (err) {
      toast.error("Failed to delete record");
      console.error(err);
    }
  };

  // Set a record for editing
  const setEditRecord = (record) => {
    setEditRecordId(record._id);
  };

  return (
    <FinancialRecordsContext.Provider
      value={{
        records,
        addRecord,
        updateRecord,
        deleteRecord,
        editRecordId,
        setEditRecord,
      }}
    >
      {children}
    </FinancialRecordsContext.Provider>
  );
};

// Custom hook
export const useFinancialRecords = () => useContext(FinancialRecordsContext);

import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editCategory, setEditCategory] = useState("");

  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/expenses");
      setExpenses(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const addExpense = async () => {
    try {
      await axios.post("http://localhost:5000/expenses", {
        title,
        amount,
        category,
      });

      fetchExpenses();

      setTitle("");
      setAmount("");
      setCategory("");
    } catch (error) {
      console.error(error);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/expenses/${id}`);
      fetchExpenses();
    } catch (error) {
      console.error(error);
    }
  };

  const updateExpense = async () => {
    try {
      await axios.put(`http://localhost:5000/expenses/${editId}`, {
        title: editTitle,
        amount: editAmount,
        category: editCategory,
      });

      setEditId(null);
      setEditTitle("");
      setEditAmount("");
      setEditCategory("");

      fetchExpenses();
    } catch (error) {
      console.error(error);
    }
  };

  const totalAmount = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="total-box">
        Total Expenses: ₹{totalAmount}
      </div>

      <div className="form-section">
        <input
          className="form-control"
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="form-control"
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          className="form-control"
          type="text"
          placeholder="Enter Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button className="btn-success" onClick={addExpense}>
          Add Expense
        </button>
      </div>

      {editId && (
        <div className="edit-box">
          <h3>Edit Expense</h3>

          <input
            className="form-control"
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />

          <input
            className="form-control"
            type="number"
            value={editAmount}
            onChange={(e) => setEditAmount(e.target.value)}
          />

          <input
            className="form-control"
            type="text"
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
          />

          <button className="btn-warning" onClick={updateExpense}>
            Update Expense
          </button>
        </div>
      )}

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Amount (₹)</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{expense.id}</td>
              <td>{expense.title}</td>
              <td>{expense.amount}</td>
              <td>{expense.category}</td>

              <td>
                <button
                  className="btn-warning"
                  onClick={() => {
                    setEditId(expense.id);
                    setEditTitle(expense.title);
                    setEditAmount(expense.amount);
                    setEditCategory(expense.category);
                  }}
                >
                  Edit
                </button>

                <button
                  className="btn-danger"
                  onClick={() => deleteExpense(expense.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
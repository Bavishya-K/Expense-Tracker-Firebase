import { useState } from "react";
import { signOut } from "firebase/auth";
import { useAddTransaction } from "../../hooks/useAddTransaction";
import { useGetTransactions } from "../../hooks/useGetTransactions";
import { useGetUserInfo } from "../../hooks/useGetUserInfo";
import { useNavigate } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

import "./track.css"; // Import only the track.css file, not auth.css
import { auth } from "../../config/firebase-config";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export const ExpenseTracker = () => {
  const { addTransaction } = useAddTransaction();
  const { transactions, transactionTotals } = useGetTransactions();
  const { name, profilePhoto } = useGetUserInfo();
  const navigate = useNavigate();

  const [description, setDescription] = useState("");
  const [transactionAmount, setTransactionAmount] = useState(0);
  const [transactionType, setTransactionType] = useState("expense");

  const { balance, income, expenses } = transactionTotals;

  const onSubmit = (e) => {
    e.preventDefault();
    addTransaction({
      description,
      transactionAmount,
      transactionType,
    });

    setDescription("");
    setTransactionAmount("");
  };

  const signUserOut = async () => {
    try {
      await signOut(auth);
      localStorage.clear();
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  const incomeData = transactions
  .filter((tx) => tx.transactionType === "income")
  .map((tx) => tx.transactionAmount);

const expenseData = transactions
  .filter((tx) => tx.transactionType === "expense")
  .map((tx) => tx.transactionAmount);

const barData = {
  labels: transactions.map((tx) => tx.description),
  datasets: [
    {
      label: "Income",
      data: incomeData,
      backgroundColor: "rgba(54, 162, 235, 1.6)", // Blue color for income
    },
    {
      label: "Expenses",
      data: expenseData,
      backgroundColor: "rgba(255, 99, 132, 1.6)", // Red color for expenses
    },
  ],
};
  return (
    
    <div className="co">
      <div className="expense-tracker">
      <div className="cont">
        <div className="head">
          <h1>{name}'s Expense Tracker</h1>
        </div>
      
        <div className="balance">
          <h3>Your Balance</h3>
          <h2 style={{ color: balance >= 0 ? "green" : "red" }}>
            {balance >= 0 ? `₹${balance}` : `-₹${Math.abs(balance)}`}
          </h2>
        </div>
        <div className="summary">
          <div className="income">
            <h4>Income</h4>
            <p>₹{income}</p>
          </div>
          <div className="expenses">
            <h4>Expenses</h4>
            <p>₹{expenses}</p>
          </div>
        </div>
        <form className="add-transaction" onSubmit={onSubmit}>
          <input
            type="text"
            placeholder="Description"
            value={description}
            required
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount"
            value={transactionAmount}
            required
            onChange={(e) => setTransactionAmount(e.target.value)}
          />
          <div className="transaction-type">
            <input
              type="radio"
              id="expense"
              value="expense"
              checked={transactionType === "expense"}
              onChange={(e) => setTransactionType(e.target.value)}
            />
            <label htmlFor="expense">Expense</label>
            <input
              type="radio"
              id="income"
              value="income"
              checked={transactionType === "income"}
              onChange={(e) => setTransactionType(e.target.value)}
            />
            <label htmlFor="income">Income</label>
          </div>
          <button type="submit">Add Transaction</button>
        </form>
        <div className="bar-graph">
          <Bar data={barData} />
        </div>
        </div>
        {profilePhoto && (
          <div className="profile">
            <img className="profile-photo" src={profilePhoto} alt={`${name}'s profile`} />
            <button className="sign-out-button" onClick={signUserOut}>
              Sign Out
            </button>
          </div>
        )}
      </div>
      <div className="transactions">
        <h2>Transactions</h2>
        <ul>
          {transactions.map((transaction, index) => {
            const { description, transactionAmount, transactionType } = transaction;
            return (
              <li key={index}>
                <h4>{description}</h4>
                <p>
                  ₹{transactionAmount} •{" "}
                  <span style={{ color: transactionType === "expense" ? "red" : "green" }}>
                    {transactionType}
                  </span>
                </p>
              </li>
            );
          })}
        </ul>
      </div>
   </div>
  );
};

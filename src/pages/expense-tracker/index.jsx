import { useState } from "react";
import { signOut } from "firebase/auth";
import { useAddTransaction } from "../../hooks/useAddTransaction";
import { useGetTransactions } from "../../hooks/useGetTransactions";
import { useDeleteTransaction } from "../../hooks/useDeleteTransaction"; // Import here
import { useGetUserInfo } from "../../hooks/useGetUserInfo";
import { useNavigate } from "react-router-dom";

import "./styles.css";
import { auth } from "../../config/firebase-config";

export const ExpenseTracker = () => {
    const { addTransaction } = useAddTransaction();
    const { transactions, transactionTotals } = useGetTransactions();
    const { deleteTransaction } = useDeleteTransaction(); // Initialize hook
    const { name, profilePhoto } = useGetUserInfo();
    const navigate = useNavigate();

    const [description, setDescription] = useState("");
    const [transactionAmount, setTransactionAmount] = useState("");
    const [transactionType, setTransactionType] = useState("expense");

    const { balance, income, expenses } = transactionTotals;

    const onSubmit = (e) => {
        e.preventDefault();
        addTransaction({
            description,
            transactionAmount: Number(transactionAmount),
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

    return (
        <div className="dashboard-layout">
            {/* Navigation Header */}
            <header className="navbar">
                <div className="brand">
                    <h2>Budget tracker</h2>
                </div>
                {profilePhoto && (
                    <div className="user-profile">
                        <img className="profile-photo" src={profilePhoto} alt={name} />
                        <span className="user-name">{name}</span>
                        <button className="sign-out-button" onClick={signUserOut}>
                            Sign Out
                        </button>
                    </div>
                )}
            </header>

            {/* Main Content Area */}
            <main className="main-content">
                {/* Left Column: Metrics & Form */}
                <div className="left-panel">
                    <div className="card balance-card">
                        <h3>Your Balance</h3>
                        <h2 className={balance >= 0 ? "positive-bal" : "negative-bal"}>
                            {balance >= 0 ? `R${balance.toFixed(2)}` : `-R${(balance * -1).toFixed(2)}`}
                        </h2>
                    </div>

                    <div className="summary-grid">
                        <div className="card income-card">
                            <h4>Income</h4>
                            <p>+ R{income.toFixed(2)}</p>
                        </div>
                        <div className="card expense-card">
                            <h4>Expenses</h4>
                            <p>- R{expenses.toFixed(2)}</p>
                        </div>
                    </div>

                    <div className="card form-card">
                        <h3>Add New Transaction</h3>
                        <form onSubmit={onSubmit}>
                            <input
                                type="text"
                                placeholder="Description"
                                value={description}
                                required
                                onChange={(e) => setDescription(e.target.value)}
                            />
                            <input
                                type="number"
                                placeholder="Amount (R)"
                                value={transactionAmount}
                                required
                                onChange={(e) => setTransactionAmount(e.target.value)}
                            />
                            <div className="radio-group">
                                <label className="radio-label">
                                    <input
                                        type="radio"
                                        id="expense"
                                        value="expense"
                                        checked={transactionType === "expense"}
                                        onChange={(e) => setTransactionType(e.target.value)}
                                    />
                                    Expense
                                </label>
                                <label className="radio-label">
                                    <input
                                        type="radio"
                                        id="income"
                                        value="income"
                                        checked={transactionType === "income"}
                                        onChange={(e) => setTransactionType(e.target.value)}
                                    />
                                    Income
                                </label>
                            </div>
                            <button type="submit" className="submit-btn">Add Transaction</button>
                        </form>
                    </div>
                </div>

                {/* Right Column: Transaction History */}
                <div className="right-panel">
                    <div className="card history-card">
                        <h3>Transaction History</h3>
                        <div className="transactions-list-wrapper">
                            {transactions.length === 0 ? (
                                <p className="empty-state">No recorded transactions yet.</p>
                            ) : (
                                <ul className="transactions-ul">
                                    {transactions.map((transaction) => {
                                        const { id, description, transactionAmount, transactionType } = transaction;
                                        return (
                                            <li key={id} className={`transaction-item ${transactionType}`}>
                                                <div className="tx-details">
                                                    <h4>{description}</h4>
                                                    <span className="tx-type-tag">{transactionType}</span>
                                                </div>
                                                <div className="tx-action">
                                                    <span className="tx-amount">
                                                        {transactionType === "expense" ? "-" : "+"}R{Number(transactionAmount).toFixed(2)}
                                                    </span>
                                                    <button
                                                        className="delete-btn"
                                                        onClick={() => deleteTransaction(id)}
                                                        title="Delete entry"
                                                    >
                                                        &times;
                                                    </button>
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
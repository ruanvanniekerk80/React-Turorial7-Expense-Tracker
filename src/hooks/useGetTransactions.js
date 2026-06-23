import { useEffect, useState, useMemo } from "react"; // Added useMemo
import {
    query,
    collection,
    where,
    orderBy,
    onSnapshot,
} from "firebase/firestore";
import { db } from "../config/firebase-config";
import { useGetUserInfo } from "./useGetUserInfo";

export const useGetTransactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [transactionTotals, setTransactionTotals] = useState({
        balance: 0.0,
        income: 0.0,
        expenses: 0.0,
    });

    // Wrapped in useMemo so the reference remains stable across renders
    const transactionCollectionRef = useMemo(() => collection(db, "transactions"), []);
    const { userID } = useGetUserInfo();

    useEffect(() => {
        // 1. If userID is missing, blank, or not fully resolved yet, 
        // completely skip setting up the listener entirely.
        if (!userID) return;

        let unsubscribe;

        try {
            const queryTransactions = query(
                transactionCollectionRef,
                where("userID", "==", userID),
                orderBy("createdAt")
            );

            unsubscribe = onSnapshot(queryTransactions, (snapshot) => {
                let docs = [];
                let totalIncome = 0;
                let totalExpenses = 0;

                snapshot.forEach((doc) => {
                    const data = doc.data();
                    const id = doc.id;

                    docs.push({ ...data, id });

                    if (data.transactionType === "expense") {
                        totalExpenses += Number(data.transactionAmount);
                    } else {
                        totalIncome += Number(data.transactionAmount);
                    }
                });

                setTransactions(docs);

                let balance = totalIncome - totalExpenses;
                setTransactionTotals({
                    balance,
                    expenses: totalExpenses,
                    income: totalIncome,
                });
            });
        } catch (err) {
            console.error("Firestore subscription error:", err);
        }

        return () => {
            if (unsubscribe) unsubscribe();
        };

        // 2. Clean, static variables declared plainly. 
        // The early return "if (!userID) return;" already handles safety.
    }, [userID, transactionCollectionRef]); 

    return { transactions, transactionTotals };
};
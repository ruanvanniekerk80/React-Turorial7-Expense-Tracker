// hooks/useDeleteTransaction.js
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../config/firebase-config";

export const useDeleteTransaction = () => {
    const deleteTransaction = async (transactionId) => {
        try {
            const transactionDocRef = doc(db, "transactions", transactionId);
            await deleteDoc(transactionDocRef);
        } catch (err) {
            console.error("Error deleting transaction: ", err);
        }
    };

    return { deleteTransaction };
};
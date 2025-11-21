import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Item, Student, Transaction, UserRole, CurrentUser } from '../types';
import { INITIAL_ITEMS, INITIAL_STUDENTS } from '../constants';

interface StoreContextType {
  items: Item[];
  students: Student[];
  transactions: Transaction[];
  currentUser: CurrentUser | null;
  login: (role: UserRole, id?: string) => boolean; // Returns success
  logout: () => void;
  addStock: (itemId: string, quantity: number) => void;
  issueItem: (studentId: string, itemId: string, quantity: number) => Promise<void>;
  getStudentBill: (studentId: string) => number;
  getStudentTransactions: (studentId: string) => Transaction[];
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Item[]>(INITIAL_ITEMS);
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);

  const login = (role: UserRole, id?: string) => {
    if (role === UserRole.ADMIN) {
      setCurrentUser({ role: UserRole.ADMIN, name: 'Administrator' });
      return true;
    }
    if (role === UserRole.STUDENT && id) {
      const student = students.find(s => s.id === id);
      if (student) {
        setCurrentUser({ role: UserRole.STUDENT, id: student.id, name: student.name });
        return true;
      }
    }
    return false;
  };

  const logout = () => setCurrentUser(null);

  const addStock = (itemId: string, quantity: number) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
    ));
  };

  const issueItem = async (studentId: string, itemId: string, quantity: number) => {
    const item = items.find(i => i.id === itemId);
    const student = students.find(s => s.id === studentId);

    if (!item || !student) throw new Error("Invalid Item or Student");
    if (item.quantity < quantity) throw new Error("Insufficient Stock");

    // Update Stock
    setItems(prev => prev.map(i => 
      i.id === itemId ? { ...i, quantity: i.quantity - quantity } : i
    ));

    // Create Transaction
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      studentId: student.id,
      itemId: item.id,
      itemName: item.name,
      itemPrice: item.price,
      quantity: quantity,
      totalCost: item.price * quantity,
      date: new Date().toISOString(),
      type: 'PURCHASE'
    };

    setTransactions(prev => [newTransaction, ...prev]);
  };

  const getStudentBill = (studentId: string) => {
    return transactions
      .filter(t => t.studentId === studentId)
      .reduce((sum, t) => sum + t.totalCost, 0);
  };

  const getStudentTransactions = (studentId: string) => {
    return transactions.filter(t => t.studentId === studentId);
  };

  return (
    <StoreContext.Provider value={{
      items,
      students,
      transactions,
      currentUser,
      login,
      logout,
      addStock,
      issueItem,
      getStudentBill,
      getStudentTransactions
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within a StoreProvider");
  return context;
};

export enum UserRole {
  ADMIN = 'ADMIN',
  STUDENT = 'STUDENT',
  GUEST = 'GUEST'
}

export interface Item {
  id: string;
  name: string;
  price: number;
  quantity: number; // Current stock
  category: 'Snack' | 'Ice Cream' | 'Beverage' | 'Other';
  image: string;
}

export interface Student {
  id: string; // Hostel ID
  name: string;
  roomNumber: string;
}

export interface Transaction {
  id: string;
  studentId: string;
  itemId: string;
  itemName: string;
  itemPrice: number;
  quantity: number;
  totalCost: number;
  date: string; // ISO string
  type: 'PURCHASE';
}

export interface CurrentUser {
  role: UserRole;
  id?: string; // Student ID if role is STUDENT
  name?: string;
}

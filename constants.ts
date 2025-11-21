import { Item, Student } from './types';

export const INITIAL_ITEMS: Item[] = [
  {
    id: '1',
    name: 'Chocolate Cone',
    price: 40,
    quantity: 50,
    category: 'Ice Cream',
    image: 'https://picsum.photos/200/200?random=1'
  },
  {
    id: '2',
    name: 'Vanilla Cup',
    price: 25,
    quantity: 30,
    category: 'Ice Cream',
    image: 'https://picsum.photos/200/200?random=2'
  },
  {
    id: '3',
    name: 'Spicy Chips',
    price: 20,
    quantity: 100,
    category: 'Snack',
    image: 'https://picsum.photos/200/200?random=3'
  },
  {
    id: '4',
    name: 'Cola Can',
    price: 35,
    quantity: 45,
    category: 'Beverage',
    image: 'https://picsum.photos/200/200?random=4'
  },
  {
    id: '5',
    name: 'Fruit Juice',
    price: 30,
    quantity: 20,
    category: 'Beverage',
    image: 'https://picsum.photos/200/200?random=5'
  }
];

export const INITIAL_STUDENTS: Student[] = [
  { id: 'H101', name: 'Alice Johnson', roomNumber: '101-A' },
  { id: 'H102', name: 'Bob Smith', roomNumber: '102-B' },
  { id: 'H103', name: 'Charlie Davis', roomNumber: '103-A' },
  { id: 'H104', name: 'Diana Prince', roomNumber: '204-C' },
];

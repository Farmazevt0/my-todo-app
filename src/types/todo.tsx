import { Timestamp } from 'firebase/firestore'; // Импортируем специальный тип

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  userId: string;
  // Теперь TypeScript точно знает, что здесь дата от Firebase
  createdAt?: Timestamp | null; 
}
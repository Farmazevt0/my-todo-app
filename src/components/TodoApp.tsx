import { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  serverTimestamp, 
  addDoc, 
  doc, 
  updateDoc, 
  deleteDoc 
} from 'firebase/firestore';
import { db, auth } from './services/firebase';
import type { Todo } from '../types/todo'; 
import { TodoItem } from './TodoItem';
import type { User } from 'firebase/auth';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Plus } from 'lucide-react';

export const TodoApp = ({ user }: { user: User }) => {
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]); // Типизируем стейт
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Запрос: только мои задачи, новые вверху
    const q = query(
      collection(db, "todos"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Todo[]; // Безопасное приведение типов
      
      setTodos(items);
      setIsLoading(false);
    }, (error) => {
      console.error("Ошибка получения данных:", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [user.uid]);

  const handleAddTodo = async () => {
    if (inputValue.trim() === '') return;
    
    const text = inputValue;
    setInputValue(''); 

    try {
      await addDoc(collection(db, "todos"), {
        text: text,
        completed: false,
        userId: user.uid,
        createdAt: serverTimestamp() // Firebase сам подставит время
      });
    } catch (e) {
      console.error("Ошибка при добавлении:", e);
    }
  };

  const toggleTodo = async (id: string, currentStatus: boolean) => {
    await updateDoc(doc(db, "todos", id), {
      completed: !currentStatus
    });
  };

  const deleteTodo = async (id: string) => {
    await deleteDoc(doc(db, "todos", id));
  };

return (
  <div className="todo-container">
    {/* Твоя шапка с аватаром и кнопкой выхода */}
    <header className="user-bar">
      {/* ... */}
    </header>

    <h1>🎯 Облачные задачи</h1>

    {/* Твое поле ввода задачи */}
    <div className="input-section">
      {/* ... */}
    </div>

    {/* ВОТ СЮДА ВСТАВЛЯЕМ СПИСОК С АНИМАЦИЕЙ */}
    <ul className="todo-list">
      <AnimatePresence>
        {!isLoading && todos.map(todo => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            onToggle={toggleTodo} 
            onDelete={deleteTodo} 
          />
        ))}
      </AnimatePresence>
    </ul>

    {/* Если идет загрузка, показываем спиннер */}
    {isLoading && <Loading />} 
  </div>
);
};
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, CheckCircle, Circle } from 'lucide-react';
import type { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, status: boolean) => void;
  onDelete: (id: string) => void;
}

export const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  return (
    <motion.li
      // Анимация появления и удаления
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      layout // Автоматически сдвигает список при удалении элемента
      className="todo-item"
    >
      <div className="todo-info">
        <button className="status-icon" onClick={() => onToggle(todo.id, todo.completed)}>
          {todo.completed ? 
            <CheckCircle size={22} color="#10b981" /> : 
            <Circle size={22} color="#94a3b8" />
          }
        </button>
        <span className={todo.completed ? 'completed' : ''}>
          {todo.text}
        </span>
      </div>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        <Trash2 size={18} />
      </button>
    </motion.li>
  );
};
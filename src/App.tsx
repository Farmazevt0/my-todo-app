import { useState, useEffect } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './components/services/firebase';
import { Login } from './components/login';
import { TodoApp } from './components/TodoApp';
import './App.css';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Слушаем: вошел юзер или вышел
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div className="loader">Загрузка...</div>;

  return (
    <div className="App">
      {user ? (
        // Если залогинен — показываем приложение и передаем юзера
        <TodoApp user={user} />
      ) : (
        // Если нет — экран входа
        <Login />
      )}
    </div>
  );
}

export default App;
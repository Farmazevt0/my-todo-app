import { auth, googleProvider } from '../components/services/firebase';
import { signInWithPopup } from 'firebase/auth';

export const Login = () => {
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="todo-card login-screen">
      <h1>Welcome!</h1>
      <p>Manage your tasks easily</p>
      <button className="add-btn" onClick={handleLogin}>
        Login with Google
      </button>
    </div>
  );
};
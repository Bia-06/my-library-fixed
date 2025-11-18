import { useState, useEffect } from 'react';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider } from './contexts/ThemeContext';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

export type User = {
  id: string;
  email: string;
  name: string;
};

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showRegister, setShowRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verificar se há usuário logado
    try {
      const loggedUser = localStorage.getItem('currentUser');
      if (loggedUser) {
        const user = JSON.parse(loggedUser);
        setCurrentUser(user);
      }
    } catch (error) {
      console.error('Erro ao carregar usuário:', error);
      localStorage.removeItem('currentUser');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-cyan-600 to-sky-700 dark:from-blue-900 dark:via-cyan-900 dark:to-sky-950">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <ThemeProvider>
      {currentUser ? (
        <>
          <Dashboard user={currentUser} onLogout={handleLogout} />
          <Toaster position="top-right" richColors />
        </>
      ) : showRegister ? (
        <>
          <Register 
            onRegister={handleLogin}
            onBackToLogin={() => setShowRegister(false)}
          />
          <Toaster position="top-right" richColors />
        </>
      ) : (
        <>
          <Login 
            onLogin={handleLogin}
            onShowRegister={() => setShowRegister(true)}
          />
          <Toaster position="top-right" richColors />
        </>
      )}
    </ThemeProvider>
  );
}

import { useState } from 'react';
import { Button } from './ui/button';
import { BookOpen, Users, BookMarked, LogOut, Library, Moon, Sun, Menu } from 'lucide-react';
import { toast } from 'sonner';
import { useTheme } from '../contexts/ThemeContext';
import type { User } from '../App';
import BooksTab from './BooksTab';
import LoansTab from './LoansTab';
import ContactsTab from './ContactsTab';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

type DashboardProps = {
  user: User;
  onLogout: () => void;
};

type Tab = 'books' | 'loans' | 'contacts';

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('books');
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    toast.success('Logout realizado com sucesso!', {
      description: 'Até logo! Volte sempre.'
    });
    setTimeout(() => {
      onLogout();
    }, 300);
  };

  const tabs = [
    { key: 'books' as Tab, icon: BookOpen, label: 'Livros', shortLabel: 'Livros' },
    { key: 'loans' as Tab, icon: BookMarked, label: 'Empréstimos', shortLabel: 'Empréstimos' },
    { key: 'contacts' as Tab, icon: Users, label: 'Contatos', shortLabel: 'Contatos' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/20 to-cyan-50/20 dark:from-gray-900 dark:via-blue-950/20 dark:to-cyan-950/20">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 via-cyan-600 to-sky-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Library className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg sm:text-xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  MyPersonal Library
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Olá, {user.name}! 👋</p>
              </div>
              <div className="sm:hidden">
                <h1 className="text-base bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  MyPersonal Library
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <Button 
                variant="ghost" 
                size="icon"
                className="rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/50 h-9 w-9 sm:h-10 sm:w-10"
                onClick={toggleTheme}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-400" />
                ) : (
                  <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-400" />
                )}
              </Button>
              
              {/* Mobile Menu */}
              <div className="sm:hidden">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl">
                      <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 dark:bg-gray-800 dark:border-gray-700">
                    <DropdownMenuItem 
                      onClick={handleLogout}
                      className="text-red-600 dark:text-red-400 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sair
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Desktop Logout */}
              <Button 
                variant="outline" 
                onClick={handleLogout}
                className="hidden sm:flex rounded-xl border-gray-200 dark:border-gray-700 hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-200 dark:hover:border-red-800 hover:text-red-700 dark:hover:text-red-400"
              >
                <LogOut className="w-4 h-4 mr-2" />
                <span className="hidden md:inline">Sair</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 sticky top-16 sm:top-20 z-40">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <nav className="flex gap-0 sm:gap-1 -mb-px overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center justify-center gap-2 px-3 sm:px-6 py-3 sm:py-4 relative transition-all whitespace-nowrap flex-1 sm:flex-none min-w-0 ${
                  activeTab === tab.key
                    ? 'text-blue-700 dark:text-blue-400'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-blue-50/50 dark:hover:bg-blue-900/20'
                }`}
              >
                <tab.icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <span className="text-sm sm:text-base truncate">{tab.shortLabel}</span>
                {activeTab === tab.key && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 rounded-t-full"></div>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 pb-20 sm:pb-8">
        {activeTab === 'books' && <BooksTab userId={user.id} />}
        {activeTab === 'loans' && <LoansTab userId={user.id} />}
        {activeTab === 'contacts' && <ContactsTab userId={user.id} />}
      </main>
    </div>
  );
}

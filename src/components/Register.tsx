import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { ArrowLeft, User, Mail, Lock, Sparkles, Library, Shield, BookOpen, Check } from 'lucide-react';
import { toast } from 'sonner';
import type { User as UserType } from '../App';

type RegisterProps = {
  onRegister: (user: UserType) => void;
  onBackToLogin: () => void;
};

export default function Register({ onRegister, onBackToLogin }: RegisterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (password !== confirmPassword) {
        toast.error('As senhas não coincidem', {
          description: 'Verifique se digitou a mesma senha nos dois campos.'
        });
        setIsLoading(false);
        return;
      }

      if (password.length < 6) {
        toast.error('Senha muito curta', {
          description: 'A senha deve ter pelo menos 6 caracteres.'
        });
        setIsLoading(false);
        return;
      }

      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.find((u: any) => u.email === email)) {
        toast.error('Email já cadastrado', {
          description: 'Este email já está em uso. Faça login ou use outro email.'
        });
        setIsLoading(false);
        return;
      }

      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password,
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      toast.success('Conta criada com sucesso!', {
        description: `Bem-vindo, ${name}!`
      });

      setTimeout(() => {
        onRegister({ id: newUser.id, email: newUser.email, name: newUser.name });
      }, 500);
    } catch (error) {
      toast.error('Erro ao criar conta', {
        description: 'Ocorreu um erro. Tente novamente.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 relative overflow-hidden">
      {/* Left Side - Hero Section */}
      <div className="hidden lg:flex relative bg-gradient-to-br from-blue-900 via-cyan-900 to-sky-900 p-12 flex-col justify-between overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-300 rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
              <Library className="w-7 h-7 text-white" />
            </div>
            <span className="text-white text-2xl">MyPersonal Library</span>
          </div>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl text-white mb-6 leading-tight">
            Comece sua<br />
            jornada<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
              literária hoje
            </span>
          </h1>
          <p className="text-white/80 text-lg max-w-md mb-8">
            Junte-se a milhares de leitores que já organizaram suas bibliotecas conosco.
          </p>

          <div className="space-y-4 max-w-md">
            {[
              { icon: Shield, text: 'Seus dados 100% seguros' },
              { icon: BookOpen, text: 'Ilimitado de livros cadastrados' },
              { icon: Sparkles, text: 'Interface moderna e intuitiva' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-white/90">
                <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <item.icon className="w-4 h-4" />
                </div>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-white/60 text-sm">© 2025 MyPersonal Library. Sua biblioteca digital.</p>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="flex items-center justify-center p-4 sm:p-8 bg-gray-50 dark:bg-gray-900 relative min-h-screen">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-200/30 dark:bg-blue-900/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-200/30 dark:bg-cyan-900/30 rounded-full blur-3xl"></div>

        <Card className="w-full max-w-md relative z-10 shadow-2xl border-0 bg-white dark:bg-gray-800 p-6 sm:p-8">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center justify-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center">
              <Library className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              MyPersonal Library
            </span>
          </div>

          <div className="mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-full text-sm mb-4 sm:mb-6">
              <Sparkles className="w-4 h-4" />
              Crie sua conta grátis
            </div>
            <h2 className="text-2xl sm:text-3xl mb-2 text-gray-900 dark:text-white">Comece agora</h2>
            <p className="text-gray-600 dark:text-gray-400">Preencha seus dados para criar sua conta</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-700 dark:text-gray-300">Nome completo</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={isLoading}
                  className="pl-11 h-11 sm:h-12 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-500 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                  className="pl-11 h-11 sm:h-12 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-500 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700 dark:text-gray-300">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  className="pl-11 h-11 sm:h-12 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-500 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-gray-700 dark:text-gray-300">Confirmar senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Digite a senha novamente"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  className="pl-11 h-11 sm:h-12 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-500 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full h-11 sm:h-12 bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 hover:from-blue-700 hover:via-cyan-700 hover:to-sky-700 text-white shadow-lg shadow-blue-500/30 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Criando conta...
                </>
              ) : (
                <>
                  <Check className="w-5 h-5 mr-2" />
                  Criar minha conta
                </>
              )}
            </Button>
          </form>

          <div className="mt-6">
            <Button
              variant="ghost"
              onClick={onBackToLogin}
              disabled={isLoading}
              className="w-full text-gray-600 dark:text-gray-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Já tenho uma conta
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

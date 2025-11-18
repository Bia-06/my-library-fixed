import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import {
  BookOpen,
  Mail,
  Lock,
  Sparkles,
  ArrowRight,
  Library,
} from "lucide-react";
import { toast } from "sonner";
import type { User } from "../App";

type LoginProps = {
  onLogin: (user: User) => void;
  onShowRegister: () => void;
};

export default function Login({
  onLogin,
  onShowRegister,
}: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const users = JSON.parse(
        localStorage.getItem("users") || "[]",
      );
      const user = users.find(
        (u: any) =>
          u.email === email && u.password === password,
      );

      if (user) {
        toast.success("Login realizado com sucesso!", {
          description: `Bem-vindo de volta, ${user.name}!`,
        });
        setTimeout(() => {
          onLogin({
            id: user.id,
            email: user.email,
            name: user.name,
          });
        }, 500);
      } else {
        toast.error("Credenciais inválidas", {
          description:
            "Email ou senha incorretos. Tente novamente.",
        });
      }
    } catch (error) {
      toast.error("Erro ao fazer login", {
        description: "Ocorreu um erro. Tente novamente.",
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
            <span className="text-white text-2xl">
              MyPersonal Library
            </span>
          </div>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl text-white mb-6 leading-tight">
            Organize sua
            <br />
            biblioteca
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
              com elegância
            </span>
          </h1>
          <p className="text-white/80 text-lg max-w-md mb-8">
            Gerencie sua coleção pessoal de livros, controle
            empréstimos e mantenha seus contatos organizados em
            um só lugar.
          </p>

          <div className="flex flex-col gap-6 max-w-md">
            <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white mb-1">
                  Catálogo Completo
                </h3>
                <p className="text-white/70 text-sm">
                  Cadastre e organize todos os seus livros com
                  facilidade
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20">
              <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white mb-1">
                  Empréstimos Inteligentes
                </h3>
                <p className="text-white/70 text-sm">
                  Acompanhe para quem você emprestou e quando
                  deve receber de volta
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-white/60 text-sm">
            © 2025 MyPersonal Library. Sua
            biblioteca digital.
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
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
              Bem-vindo de volta
            </div>
            <h2 className="text-2xl sm:text-3xl mb-2 text-gray-900 dark:text-white">
              Entrar na sua conta
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Digite suas credenciais para acessar
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-gray-700 dark:text-gray-300"
              >
                Email
              </Label>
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
              <Label
                htmlFor="password"
                className="text-gray-700 dark:text-gray-300"
              >
                Senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  className="pl-11 h-11 sm:h-12 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-500 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 sm:h-12 bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 hover:from-blue-700 hover:via-cyan-700 hover:to-sky-700 text-white shadow-lg shadow-blue-500/30 group disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Entrando...
                </>
              ) : (
                <>
                  Entrar
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 sm:mt-8 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
              Ainda não tem uma conta?
            </p>
            <Button
              variant="outline"
              onClick={onShowRegister}
              disabled={isLoading}
              className="w-full border-2 border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/50 hover:border-blue-300 dark:hover:border-blue-700 text-blue-700 dark:text-blue-300"
            >
              Criar nova conta
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Card, CardContent } from './ui/card';
import { Plus, Search, Pencil, Trash2, BookOpen, Library, Sparkles, BookMarked } from 'lucide-react';
import { Badge } from './ui/badge';
import { toast } from 'sonner';

export type Book = {
  id: string;
  userId: string;
  title: string;
  author: string;
  genre: string;
  year: string;
  isbn: string;
  status: 'available' | 'borrowed';
};

type BooksTabProps = {
  userId: string;
};

export default function BooksTab({ userId }: BooksTabProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    year: '',
    isbn: '',
  });

  useEffect(() => {
    loadBooks();
  }, [userId]);

  const loadBooks = () => {
    try {
      const allBooks = JSON.parse(localStorage.getItem('books') || '[]');
      const userBooks = allBooks.filter((book: Book) => book.userId === userId);
      setBooks(userBooks);
    } catch (error) {
      console.error('Erro ao carregar livros:', error);
      toast.error('Erro ao carregar livros');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const allBooks = JSON.parse(localStorage.getItem('books') || '[]');

      if (editingBook) {
        const updatedBooks = allBooks.map((book: Book) =>
          book.id === editingBook.id
            ? { ...book, ...formData }
            : book
        );
        localStorage.setItem('books', JSON.stringify(updatedBooks));
        toast.success('Livro atualizado!', {
          description: `"${formData.title}" foi atualizado com sucesso.`
        });
      } else {
        const newBook: Book = {
          id: Date.now().toString(),
          userId,
          ...formData,
          status: 'available',
        };
        allBooks.push(newBook);
        localStorage.setItem('books', JSON.stringify(allBooks));
        toast.success('Livro adicionado!', {
          description: `"${formData.title}" foi adicionado à sua biblioteca.`
        });
      }

      resetForm();
      loadBooks();
    } catch (error) {
      console.error('Erro ao salvar livro:', error);
      toast.error('Erro ao salvar livro', {
        description: 'Tente novamente.'
      });
    }
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      genre: book.genre,
      year: book.year,
      isbn: book.isbn,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (book: Book) => {
    if (book.status === 'borrowed') {
      toast.error('Não é possível excluir', {
        description: 'Este livro está emprestado. Registre a devolução primeiro.'
      });
      return;
    }

    toast.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          try {
            const allBooks = JSON.parse(localStorage.getItem('books') || '[]');
            const updatedBooks = allBooks.filter((b: Book) => b.id !== book.id);
            localStorage.setItem('books', JSON.stringify(updatedBooks));
            loadBooks();
            resolve(true);
          } catch (error) {
            throw error;
          }
        }, 500);
      }),
      {
        loading: 'Excluindo livro...',
        success: `"${book.title}" foi removido da biblioteca.`,
        error: 'Erro ao excluir livro.'
      }
    );
  };

  const resetForm = () => {
    setFormData({ title: '', author: '', genre: '', year: '', isbn: '' });
    setEditingBook(null);
    setIsDialogOpen(false);
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.genre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.isbn.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalBooks = books.length;
  const availableBooks = books.filter(b => b.status === 'available').length;
  const borrowedBooks = books.filter(b => b.status === 'borrowed').length;

  const stats = [
    {
      label: 'Total de Livros',
      value: totalBooks,
      icon: Library,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-950/50 dark:to-cyan-950/50',
      iconBg: 'from-blue-500 to-cyan-600',
    },
    {
      label: 'Disponíveis',
      value: availableBooks,
      icon: BookOpen,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50',
      iconBg: 'from-green-500 to-emerald-600',
    },
    {
      label: 'Emprestados',
      value: borrowedBooks,
      icon: BookMarked,
      color: 'from-amber-500 to-orange-500',
      bgColor: 'from-amber-50 to-orange-50 dark:from-amber-950/50 dark:to-orange-950/50',
      iconBg: 'from-amber-500 to-orange-600',
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-xs sm:text-sm text-blue-600 dark:text-blue-400">Sua Coleção</span>
          </div>
          <h2 className="text-2xl sm:text-3xl dark:text-white">Meus Livros</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">Gerencie sua biblioteca pessoal</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              onClick={resetForm}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-lg shadow-blue-500/30 h-11 sm:h-12 px-5 sm:px-6 rounded-xl w-full sm:w-auto"
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              <span className="text-sm sm:text-base">Adicionar Livro</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] dark:bg-gray-800">
            <DialogHeader>
              <DialogTitle className="text-2xl dark:text-white">{editingBook ? 'Editar Livro' : 'Novo Livro'}</DialogTitle>
              <DialogDescription className="dark:text-gray-400">
                {editingBook
                  ? 'Atualize as informações do livro'
                  : 'Adicione um novo livro à sua coleção'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-5 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="dark:text-gray-300">Título do Livro</Label>
                  <Input
                    id="title"
                    placeholder="Ex: 1984"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder:text-gray-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="author" className="dark:text-gray-300">Autor</Label>
                  <Input
                    id="author"
                    placeholder="Ex: George Orwell"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    required
                    className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder:text-gray-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="genre" className="dark:text-gray-300">Gênero</Label>
                    <Input
                      id="genre"
                      placeholder="Ex: Ficção"
                      value={formData.genre}
                      onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                      required
                      className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder:text-gray-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year" className="dark:text-gray-300">Ano</Label>
                    <Input
                      id="year"
                      type="number"
                      placeholder="2024"
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      required
                      min="1000"
                      max="2100"
                      className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder:text-gray-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="isbn" className="dark:text-gray-300">ISBN</Label>
                  <Input
                    id="isbn"
                    placeholder="Ex: 978-3-16-148410-0"
                    value={formData.isbn}
                    onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
                    required
                    className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder:text-gray-500"
                  />
                </div>
              </div>
              <DialogFooter className="gap-2">
                <Button type="button" variant="outline" onClick={resetForm} className="rounded-xl dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
                  Cancelar
                </Button>
                <Button 
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-xl"
                >
                  {editingBook ? 'Salvar Alterações' : 'Adicionar Livro'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card 
            key={index} 
            className={`border-0 bg-gradient-to-br ${stat.bgColor} overflow-hidden relative group hover:shadow-xl transition-all duration-300`}
          >
            <CardContent className="pt-6 pb-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{stat.label}</p>
                  <p className={`text-4xl bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.iconBg} rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </CardContent>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Card>
        ))}
      </div>

      {/* Search Bar */}
      <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
            <Input
              placeholder="Buscar por título, autor, gênero ou ISBN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-14 text-base rounded-xl border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Books Grid */}
      {filteredBooks.length === 0 ? (
        <Card className="border-2 border-dashed border-gray-300 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50">
          <CardContent className="py-16 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/50 dark:to-cyan-900/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl mb-2 text-gray-900 dark:text-white">
              {searchTerm ? 'Nenhum livro encontrado' : 'Sua biblioteca está vazia'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {searchTerm ? 'Tente buscar com outros termos' : 'Comece adicionando seu primeiro livro!'}
            </p>
            {!searchTerm && (
              <Button 
                onClick={() => setIsDialogOpen(true)}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Primeiro Livro
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <Card 
              key={book.id} 
              className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white dark:bg-gray-800 overflow-hidden animate-in fade-in slide-in-from-bottom-4"
            >
              <div className={`h-2 bg-gradient-to-r ${
                book.status === 'available' 
                  ? 'from-green-500 to-emerald-500' 
                  : 'from-amber-500 to-orange-500'
              }`}></div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/50 dark:to-cyan-900/50 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <Badge 
                    variant={book.status === 'available' ? 'default' : 'secondary'} 
                    className={`${
                      book.status === 'available' 
                        ? 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800' 
                        : 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800'
                    } rounded-lg px-3`}
                  >
                    {book.status === 'available' ? '✓ Disponível' : '⊙ Emprestado'}
                  </Badge>
                </div>
                
                <h3 className="text-lg line-clamp-2 mb-2 min-h-[3.5rem] group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors dark:text-white">
                  {book.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">por {book.author}</p>
                
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400 rounded-lg text-sm">
                    {book.genre}
                  </span>
                  <span className="text-gray-500 dark:text-gray-500 text-sm">• {book.year}</span>
                </div>
                
                {book.isbn && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">ISBN: {book.isbn}</p>
                )}
                
                <div className="flex gap-2 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(book)}
                    className="flex-1 hover:bg-blue-50 dark:hover:bg-blue-900/50 hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-700 dark:hover:text-blue-400 rounded-xl h-10 dark:border-gray-600 dark:text-gray-300"
                  >
                    <Pencil className="w-4 h-4 mr-2" />
                    Editar
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(book)}
                    disabled={book.status === 'borrowed'}
                    className="flex-1 hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-300 dark:hover:border-red-800 hover:text-red-700 dark:hover:text-red-400 disabled:opacity-50 rounded-xl h-10 dark:border-gray-600 dark:text-gray-300"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Excluir
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
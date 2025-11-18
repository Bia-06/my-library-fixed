import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Card, CardContent } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, RotateCcw, Calendar, Sparkles, TrendingUp, Check, Pencil, AlertCircle } from 'lucide-react';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import type { Book } from './BooksTab';

export type Contact = {
  id: string;
  userId: string;
  name: string;
  email: string;
};

export type Loan = {
  id: string;
  userId: string;
  bookId: string;
  contactId: string;
  loanDate: string;
  expectedReturnDate: string;
  returnDate: string | null;
  status: 'active' | 'returned' | 'overdue';
};

type LoansTabProps = {
  userId: string;
};

export default function LoansTab({ userId }: LoansTabProps) {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingLoan, setEditingLoan] = useState<Loan | null>(null);
  const [formData, setFormData] = useState({
    bookId: '',
    contactId: '',
    loanDate: new Date().toISOString().split('T')[0],
    expectedReturnDate: '',
  });

  useEffect(() => {
    loadData();
  }, [userId]);

  const loadData = () => {
    try {
      const allLoans = JSON.parse(localStorage.getItem('loans') || '[]');
      let userLoans = allLoans.filter((loan: Loan) => loan.userId === userId);
      
      // Atualizar status de empréstimos atrasados
      const today = new Date().toISOString().split('T')[0];
      userLoans = userLoans.map((loan: Loan) => {
        if (loan.status === 'active' && loan.expectedReturnDate < today) {
          return { ...loan, status: 'overdue' as const };
        }
        return loan;
      });
      
      // Salvar atualizações
      const updatedAllLoans = allLoans.map((loan: Loan) => {
        const updated = userLoans.find((ul: Loan) => ul.id === loan.id);
        return updated || loan;
      });
      localStorage.setItem('loans', JSON.stringify(updatedAllLoans));
      
      setLoans(userLoans);

      const allBooks = JSON.parse(localStorage.getItem('books') || '[]');
      const userBooks = allBooks.filter((book: Book) => book.userId === userId);
      setBooks(userBooks);

      const allContacts = JSON.parse(localStorage.getItem('contacts') || '[]');
      const userContacts = allContacts.filter((contact: Contact) => contact.userId === userId);
      setContacts(userContacts);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      toast.error('Erro ao carregar dados');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const allLoans = JSON.parse(localStorage.getItem('loans') || '[]');
      const allBooks = JSON.parse(localStorage.getItem('books') || '[]');

      const newLoan: Loan = {
        id: Date.now().toString(),
        userId,
        ...formData,
        returnDate: null,
        status: 'active',
      };

      allLoans.push(newLoan);
      localStorage.setItem('loans', JSON.stringify(allLoans));

      const updatedBooks = allBooks.map((book: Book) =>
        book.id === formData.bookId ? { ...book, status: 'borrowed' } : book
      );
      localStorage.setItem('books', JSON.stringify(updatedBooks));

      const bookTitle = getBookTitle(formData.bookId);
      const contactName = getContactName(formData.contactId);

      toast.success('Empréstimo registrado!', {
        description: `"${bookTitle}" foi emprestado para ${contactName}.`
      });

      resetForm();
      loadData();
    } catch (error) {
      console.error('Erro ao criar empréstimo:', error);
      toast.error('Erro ao criar empréstimo', {
        description: 'Tente novamente.'
      });
    }
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLoan) return;

    try {
      const allLoans = JSON.parse(localStorage.getItem('loans') || '[]');
      
      // Recalcular o status baseado na nova data
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const newExpectedDate = new Date(formData.expectedReturnDate);
      newExpectedDate.setHours(0, 0, 0, 0);
      
      // Se a nova data for no futuro, status volta para 'active'
      // Se a nova data ainda estiver no passado, continua 'overdue'
      const newStatus = newExpectedDate >= today ? 'active' : 'overdue';
      
      const updatedLoans = allLoans.map((l: Loan) =>
        l.id === editingLoan.id
          ? { ...l, expectedReturnDate: formData.expectedReturnDate, status: newStatus }
          : l
      );
      localStorage.setItem('loans', JSON.stringify(updatedLoans));

      const statusMessage = newStatus === 'active' 
        ? 'O empréstimo voltou para o status ativo.'
        : 'Atenção: a data ainda está no passado.';

      toast.success('Empréstimo atualizado!', {
        description: statusMessage
      });

      setIsEditDialogOpen(false);
      setEditingLoan(null);
      loadData();
    } catch (error) {
      console.error('Erro ao atualizar empréstimo:', error);
      toast.error('Erro ao atualizar empréstimo');
    }
  };

  const handleReturn = (loan: Loan) => {
    toast.promise(
      new Promise((resolve) => {
        setTimeout(() => {
          try {
            const allLoans = JSON.parse(localStorage.getItem('loans') || '[]');
            const allBooks = JSON.parse(localStorage.getItem('books') || '[]');
            
            const updatedLoans = allLoans.map((l: Loan) =>
              l.id === loan.id
                ? { ...l, returnDate: new Date().toISOString().split('T')[0], status: 'returned' }
                : l
            );
            localStorage.setItem('loans', JSON.stringify(updatedLoans));

            const updatedBooks = allBooks.map((book: Book) =>
              book.id === loan.bookId ? { ...book, status: 'available' } : book
            );
            localStorage.setItem('books', JSON.stringify(updatedBooks));

            loadData();
            resolve(true);
          } catch (error) {
            throw error;
          }
        }, 500);
      }),
      {
        loading: 'Registrando devolução...',
        success: `"${getBookTitle(loan.bookId)}" foi devolvido com sucesso!`,
        error: 'Erro ao registrar devolução.'
      }
    );
  };

  const handleEdit = (loan: Loan) => {
    setEditingLoan(loan);
    setFormData({
      bookId: loan.bookId,
      contactId: loan.contactId,
      loanDate: loan.loanDate,
      expectedReturnDate: loan.expectedReturnDate,
    });
    setIsEditDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      bookId: '',
      contactId: '',
      loanDate: new Date().toISOString().split('T')[0],
      expectedReturnDate: '',
    });
    setIsDialogOpen(false);
  };

  const getBookTitle = (bookId: string) => {
    const book = books.find(b => b.id === bookId);
    return book ? book.title : 'Livro não encontrado';
  };

  const getContactName = (contactId: string) => {
    const contact = contacts.find(c => c.id === contactId);
    return contact ? contact.name : 'Contato não encontrado';
  };

  const availableBooks = books.filter(book => book.status === 'available');
  const activeLoans = loans.filter(loan => loan.status === 'active' || loan.status === 'overdue');
  const overdueLoans = loans.filter(loan => loan.status === 'overdue');
  const returnedLoans = loans.filter(loan => loan.status === 'returned');
  const totalLoans = loans.length;

  const stats = [
    {
      label: 'Total',
      value: totalLoans,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-950/50 dark:to-cyan-950/50',
      iconBg: 'from-blue-500 to-cyan-600',
    },
    {
      label: 'Ativos',
      value: activeLoans.length,
      color: 'from-amber-500 to-orange-500',
      bgColor: 'from-amber-50 to-orange-50 dark:from-amber-950/50 dark:to-orange-950/50',
      iconBg: 'from-amber-500 to-orange-600',
    },
    {
      label: 'Devolvidos',
      value: returnedLoans.length,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50',
      iconBg: 'from-green-500 to-emerald-600',
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-xs sm:text-sm text-blue-600 dark:text-blue-400">Gerenciamento</span>
          </div>
          <h2 className="text-2xl sm:text-3xl dark:text-white">Empréstimos</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">Acompanhe seus livros emprestados</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              onClick={resetForm}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-lg shadow-blue-500/30 h-11 sm:h-12 px-5 sm:px-6 rounded-xl w-full sm:w-auto"
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              <span className="text-sm sm:text-base">Novo Empréstimo</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] dark:bg-gray-800">
            <DialogHeader>
              <DialogTitle className="text-2xl dark:text-white">Novo Empréstimo</DialogTitle>
              <DialogDescription className="dark:text-gray-400">
                Selecione o livro, contato e datas do empréstimo
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-5 py-4">
                <div className="space-y-2">
                  <Label htmlFor="bookId" className="dark:text-gray-300">Livro</Label>
                  <Select
                    value={formData.bookId}
                    onValueChange={(value) => setFormData({ ...formData, bookId: value })}
                    required
                  >
                    <SelectTrigger className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                      <SelectValue placeholder="Selecione um livro" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableBooks.length === 0 ? (
                        <div className="p-4 text-sm text-gray-500 text-center">
                          Nenhum livro disponível para empréstimo
                        </div>
                      ) : (
                        availableBooks.map((book) => (
                          <SelectItem key={book.id} value={book.id}>
                            {book.title} - {book.author}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactId" className="dark:text-gray-300">Contato</Label>
                  <Select
                    value={formData.contactId}
                    onValueChange={(value) => setFormData({ ...formData, contactId: value })}
                    required
                  >
                    <SelectTrigger className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                      <SelectValue placeholder="Selecione um contato" />
                    </SelectTrigger>
                    <SelectContent>
                      {contacts.length === 0 ? (
                        <div className="p-4 text-sm text-gray-500 text-center">
                          Nenhum contato cadastrado
                        </div>
                      ) : (
                        contacts.map((contact) => (
                          <SelectItem key={contact.id} value={contact.id}>
                            {contact.name}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="loanDate" className="dark:text-gray-300">Data do Empréstimo</Label>
                  <Input
                    id="loanDate"
                    type="date"
                    value={formData.loanDate}
                    onChange={(e) => setFormData({ ...formData, loanDate: e.target.value })}
                    required
                    max={new Date().toISOString().split('T')[0]}
                    className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expectedReturnDate" className="dark:text-gray-300">Data Prevista de Devolução</Label>
                  <Input
                    id="expectedReturnDate"
                    type="date"
                    value={formData.expectedReturnDate}
                    onChange={(e) => setFormData({ ...formData, expectedReturnDate: e.target.value })}
                    required
                    min={formData.loanDate}
                    className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
              </div>
              <DialogFooter className="gap-2">
                <Button type="button" variant="outline" onClick={resetForm} className="rounded-xl dark:border-gray-600 dark:text-gray-300">
                  Cancelar
                </Button>
                <Button 
                  type="submit" 
                  disabled={availableBooks.length === 0 || contacts.length === 0}
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-xl"
                >
                  Criar Empréstimo
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px] dark:bg-gray-800">
            <DialogHeader>
              <DialogTitle className="text-2xl dark:text-white">Editar Empréstimo</DialogTitle>
              <DialogDescription className="dark:text-gray-400">
                Atualize a data prevista de devolução
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleUpdate}>
              <div className="space-y-5 py-4">
                <div className="space-y-2">
                  <Label className="dark:text-gray-300">Livro</Label>
                  <Input
                    value={editingLoan ? getBookTitle(editingLoan.bookId) : ''}
                    disabled
                    className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="dark:text-gray-300">Contato</Label>
                  <Input
                    value={editingLoan ? getContactName(editingLoan.contactId) : ''}
                    disabled
                    className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editExpectedReturnDate" className="dark:text-gray-300">Data Prevista de Devolução</Label>
                  <Input
                    id="editExpectedReturnDate"
                    type="date"
                    value={formData.expectedReturnDate}
                    onChange={(e) => setFormData({ ...formData, expectedReturnDate: e.target.value })}
                    required
                    className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
              </div>
              <DialogFooter className="gap-2">
                <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)} className="rounded-xl dark:border-gray-600 dark:text-gray-300">
                  Cancelar
                </Button>
                <Button 
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-xl"
                >
                  Atualizar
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
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
              </div>
            </CardContent>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Card>
        ))}
      </div>

      {/* Overdue Loans */}
      {overdueLoans.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-red-500 to-rose-500 rounded-full"></div>
            <h3 className="text-xl dark:text-white">Empréstimos Atrasados</h3>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {overdueLoans.map((loan) => (
              <Card 
                key={loan.id} 
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-gray-800 overflow-hidden animate-in fade-in slide-in-from-bottom-4"
              >
                <div className="h-2 bg-gradient-to-r from-red-500 to-rose-500"></div>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-rose-100 dark:from-red-900/50 dark:to-rose-900/50 rounded-xl flex items-center justify-center flex-shrink-0">
                          <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg mb-1 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors dark:text-white">
                            {getBookTitle(loan.bookId)}
                          </h4>
                          <p className="text-gray-600 dark:text-gray-400 mb-2">Emprestado para {getContactName(loan.contactId)}</p>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(loan.loanDate).toLocaleDateString('pt-BR')}
                            </span>
                            <span>→</span>
                            <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
                              Previsto: {new Date(loan.expectedReturnDate).toLocaleDateString('pt-BR')}
                            </span>
                            <Badge className="bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800 rounded-lg">
                              Atrasado
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(loan)}
                        className="hover:bg-blue-50 dark:hover:bg-blue-900/50 hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-700 dark:hover:text-blue-400 rounded-xl dark:border-gray-600 dark:text-gray-300"
                      >
                        <Pencil className="w-4 h-4 mr-2" />
                        Estender
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReturn(loan)}
                        className="hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-300 dark:hover:border-green-700 hover:text-green-700 dark:hover:text-green-400 rounded-xl dark:border-gray-600 dark:text-gray-300"
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Registrar Devolução
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Active Loans */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-8 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
          <h3 className="text-xl dark:text-white">Empréstimos Ativos</h3>
        </div>

        {activeLoans.length === 0 ? (
          <Card className="border-2 border-dashed border-gray-300 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50">
            <CardContent className="py-12 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/50 dark:to-orange-900/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-lg mb-2 text-gray-900 dark:text-white">Nenhum empréstimo ativo</h3>
              <p className="text-gray-600 dark:text-gray-400">Os empréstimos ativos aparecerão aqui</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {activeLoans.map((loan) => (
              <Card 
                key={loan.id} 
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-gray-800 overflow-hidden animate-in fade-in slide-in-from-bottom-4"
              >
                <div className="h-2 bg-gradient-to-r from-amber-500 to-orange-500"></div>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/50 dark:to-orange-900/50 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg mb-1 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors dark:text-white">
                            {getBookTitle(loan.bookId)}
                          </h4>
                          <p className="text-gray-600 dark:text-gray-400 mb-2">Emprestado para {getContactName(loan.contactId)}</p>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(loan.loanDate).toLocaleDateString('pt-BR')}
                            </span>
                            <span>→</span>
                            <span className="flex items-center gap-1">
                              Previsto: {new Date(loan.expectedReturnDate).toLocaleDateString('pt-BR')}
                            </span>
                            <Badge className="bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800 rounded-lg">
                              Em empréstimo
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(loan)}
                        className="hover:bg-blue-50 dark:hover:bg-blue-900/50 hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-700 dark:hover:text-blue-400 rounded-xl dark:border-gray-600"
                      >
                        <Pencil className="w-4 h-4 mr-2" />
                        Editar
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => handleReturn(loan)}
                        className="hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-300 dark:hover:border-green-700 hover:text-green-700 dark:hover:text-green-400 rounded-xl dark:border-gray-600"
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Registrar Devolução
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Returned Loans */}
      {returnedLoans.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full"></div>
            <h3 className="text-xl dark:text-white">Histórico de Devoluções</h3>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {returnedLoans.map((loan) => (
              <Card 
                key={loan.id} 
                className="border-0 bg-gradient-to-br from-green-50/50 to-white dark:from-green-950/30 dark:to-gray-800 hover:shadow-md transition-shadow"
              >
                <div className="h-1 bg-gradient-to-r from-green-500 to-emerald-500"></div>
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/50 dark:to-emerald-900/50 rounded-xl flex items-center justify-center">
                        <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="mb-1 dark:text-white">{getBookTitle(loan.bookId)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{getContactName(loan.contactId)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(loan.loanDate).toLocaleDateString('pt-BR')}
                      </span>
                      <span>→</span>
                      <span>{loan.returnDate ? new Date(loan.returnDate).toLocaleDateString('pt-BR') : '-'}</span>
                      <Badge className="bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800 rounded-lg">
                        Devolvido
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Card, CardContent } from './ui/card';
import { Plus, Search, Pencil, Trash2, Users, Mail, UserCircle, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export type Contact = {
  id: string;
  userId: string;
  name: string;
  email: string;
};

type ContactsTabProps = {
  userId: string;
};

export default function ContactsTab({ userId }: ContactsTabProps) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  useEffect(() => {
    loadContacts();
  }, [userId]);

  const loadContacts = () => {
    try {
      const allContacts = JSON.parse(localStorage.getItem('contacts') || '[]');
      const userContacts = allContacts.filter((contact: Contact) => contact.userId === userId);
      setContacts(userContacts);
    } catch (error) {
      console.error('Erro ao carregar contatos:', error);
      toast.error('Erro ao carregar contatos');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const allContacts = JSON.parse(localStorage.getItem('contacts') || '[]');

      if (editingContact) {
        const updatedContacts = allContacts.map((contact: Contact) =>
          contact.id === editingContact.id
            ? { ...contact, ...formData }
            : contact
        );
        localStorage.setItem('contacts', JSON.stringify(updatedContacts));
        toast.success('Contato atualizado!', {
          description: `${formData.name} foi atualizado com sucesso.`
        });
      } else {
        const newContact: Contact = {
          id: Date.now().toString(),
          userId,
          ...formData,
        };
        allContacts.push(newContact);
        localStorage.setItem('contacts', JSON.stringify(allContacts));
        toast.success('Contato adicionado!', {
          description: `${formData.name} foi adicionado aos seus contatos.`
        });
      }

      resetForm();
      loadContacts();
    } catch (error) {
      console.error('Erro ao salvar contato:', error);
      toast.error('Erro ao salvar contato', {
        description: 'Tente novamente.'
      });
    }
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setFormData({
      name: contact.name,
      email: contact.email,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (contact: Contact) => {
    try {
      const allLoans = JSON.parse(localStorage.getItem('loans') || '[]');
      const hasActiveLoans = allLoans.some(
        (loan: any) => loan.contactId === contact.id && loan.status === 'active'
      );

      if (hasActiveLoans) {
        toast.error('Não é possível excluir', {
          description: 'Este contato possui empréstimos ativos. Registre as devoluções primeiro.'
        });
        return;
      }

      toast.promise(
        new Promise((resolve) => {
          setTimeout(() => {
            try {
              const allContacts = JSON.parse(localStorage.getItem('contacts') || '[]');
              const updatedContacts = allContacts.filter((c: Contact) => c.id !== contact.id);
              localStorage.setItem('contacts', JSON.stringify(updatedContacts));
              loadContacts();
              resolve(true);
            } catch (error) {
              throw error;
            }
          }, 500);
        }),
        {
          loading: 'Excluindo contato...',
          success: `${contact.name} foi removido dos contatos.`,
          error: 'Erro ao excluir contato.'
        }
      );
    } catch (error) {
      console.error('Erro ao excluir contato:', error);
      toast.error('Erro ao excluir contato');
    }
  };

  const resetForm = () => {
    setFormData({ name: '', email: '' });
    setEditingContact(null);
    setIsDialogOpen(false);
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalContacts = contacts.length;

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-xs sm:text-sm text-blue-600 dark:text-blue-400">Rede de Leitores</span>
          </div>
          <h2 className="text-2xl sm:text-3xl dark:text-white">Meus Contatos</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1">Gerencie as pessoas para quem você empresta</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              onClick={resetForm}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-lg shadow-blue-500/30 h-11 sm:h-12 px-5 sm:px-6 rounded-xl w-full sm:w-auto"
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              <span className="text-sm sm:text-base">Adicionar Contato</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] dark:bg-gray-800">
            <DialogHeader>
              <DialogTitle className="text-2xl dark:text-white">
                {editingContact ? 'Editar Contato' : 'Novo Contato'}
              </DialogTitle>
              <DialogDescription className="dark:text-gray-400">
                {editingContact
                  ? 'Atualize as informações do contato'
                  : 'Adicione uma nova pessoa à sua rede'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="space-y-5 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="dark:text-gray-300">Nome completo</Label>
                  <Input
                    id="name"
                    placeholder="Ex: Maria Silva"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="h-11 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder:text-gray-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="dark:text-gray-300">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="maria@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                  {editingContact ? 'Salvar Alterações' : 'Adicionar Contato'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Card */}
      <Card className="border-0 bg-gradient-to-br from-sky-50 to-blue-50 dark:from-sky-950/50 dark:to-blue-950/50 overflow-hidden relative group hover:shadow-xl transition-all duration-300">
        <CardContent className="pt-6 pb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total de Contatos</p>
              <p className="text-4xl bg-gradient-to-r from-sky-500 to-blue-500 bg-clip-text text-transparent">
                {totalContacts}
              </p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
              <Users className="w-7 h-7 text-white" />
            </div>
          </div>
        </CardContent>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </Card>

      {/* Search Bar */}
      <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
            <Input
              placeholder="Buscar por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-14 text-base rounded-xl border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Contacts Grid */}
      {filteredContacts.length === 0 ? (
        <Card className="border-2 border-dashed border-gray-300 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50">
          <CardContent className="py-16 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-sky-100 to-blue-100 dark:from-sky-900/50 dark:to-blue-900/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl mb-2 text-gray-900 dark:text-white">
              {searchTerm ? 'Nenhum contato encontrado' : 'Nenhum contato cadastrado'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {searchTerm ? 'Tente buscar com outros termos' : 'Adicione contatos para gerenciar empréstimos'}
            </p>
            {!searchTerm && (
              <Button 
                onClick={() => setIsDialogOpen(true)}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Primeiro Contato
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContacts.map((contact) => (
            <Card 
              key={contact.id} 
              className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white dark:bg-gray-800 overflow-hidden animate-in fade-in slide-in-from-bottom-4"
            >
              <div className="h-2 bg-gradient-to-r from-sky-500 to-blue-500"></div>
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center mb-5">
                  <div className="w-20 h-20 bg-gradient-to-br from-sky-100 to-blue-100 dark:from-sky-900/50 dark:to-blue-900/50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <UserCircle className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg mb-2 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors dark:text-white">
                    {contact.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <Mail className="w-4 h-4" />
                    <p className="truncate max-w-[200px]">{contact.email}</p>
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(contact)}
                    className="flex-1 hover:bg-blue-50 dark:hover:bg-blue-900/50 hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-700 dark:hover:text-blue-400 rounded-xl h-10 dark:border-gray-600 dark:text-gray-300"
                  >
                    <Pencil className="w-4 h-4 mr-2" />
                    Editar
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(contact)}
                    className="flex-1 hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-300 dark:hover:border-red-800 hover:text-red-700 dark:hover:text-red-400 rounded-xl h-10 dark:border-gray-600 dark:text-gray-300"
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
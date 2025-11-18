# 📚 BookVault - Sistema de Gerenciamento de Biblioteca Pessoal

Um sistema completo e moderno para gerenciar sua biblioteca pessoal, controlar empréstimos de livros e organizar contatos.

## ✨ Características

### 🔐 **Autenticação**
- Sistema de login e registro de usuários
- Armazenamento seguro de dados no localStorage
- Validação de formulários
- Feedback visual com toast notifications

### 📖 **Gerenciamento de Livros**
- Cadastrar livros com título, autor, gênero e ano
- Editar informações dos livros
- Excluir livros (apenas disponíveis)
- Busca em tempo real por título, autor ou gênero
- Status automático (disponível/emprestado)
- Estatísticas visuais (total, disponíveis, emprestados)

### 📝 **Controle de Empréstimos**
- Criar empréstimos vinculando livro e contato
- Registrar data do empréstimo
- Marcar devoluções
- Histórico completo de empréstimos
- Atualização automática de status dos livros

### 👥 **Gestão de Contatos**
- Cadastrar contatos com nome e email
- Editar informações dos contatos
- Excluir contatos (bloqueado se houver empréstimos ativos)
- Busca em tempo real

## 🎨 Design

- **Interface moderna e elegante** com gradientes e animações suaves
- **Responsivo** - funciona perfeitamente em desktop, tablet e mobile
- **Modo claro** com cores vibrantes (roxo, violeta, índigo)
- **Feedback visual** com toast notifications (sonner)
- **Animações** suaves de entrada e hover effects
- **Ícones** do Lucide React
- **Componentes** do shadcn/ui

## 🛠️ Tecnologias

- **React** com TypeScript
- **Tailwind CSS** para estilização
- **shadcn/ui** para componentes
- **Sonner** para notificações toast
- **Lucide React** para ícones
- **localStorage** para persistência de dados

## 📂 Estrutura do Projeto

```
/
├── App.tsx                      # Componente principal
├── components/
│   ├── Login.tsx               # Tela de login
│   ├── Register.tsx            # Tela de registro
│   ├── Dashboard.tsx           # Dashboard principal
│   ├── BooksTab.tsx            # Gerenciamento de livros
│   ├── LoansTab.tsx            # Controle de empréstimos
│   ├── ContactsTab.tsx         # Gestão de contatos
│   └── ui/                     # Componentes shadcn/ui
└── README.md                    # Este arquivo
```

## 🚀 Funcionalidades Técnicas

### Validações
- Validação de email
- Senha mínima de 6 caracteres
- Confirmação de senha
- Validação de ano (1000-2100)
- Bloqueio de exclusão com empréstimos ativos

### Toast Notifications
- Sucesso ao criar/editar/excluir
- Erros com descrições claras
- Loading states em operações assíncronas
- Promises com feedback visual

### Estado e Dados
- Gerenciamento de estado com React Hooks
- Persistência em localStorage
- Carregamento automático ao iniciar
- Sincronização entre componentes

### UX/UI
- Loading states em todas as ações
- Confirmações visuais
- Empty states informativos
- Animações de entrada (fade-in, slide-in)
- Hover effects em cards
- Disabled states contextuais

## 📊 Estatísticas

Cada seção possui cards de estatísticas visuais:
- **Livros**: Total, Disponíveis, Emprestados
- **Empréstimos**: Total, Ativos, Devolvidos
- **Contatos**: Total de contatos cadastrados

## 🎯 Casos de Uso

1. **Colecionador de Livros**: Organize sua biblioteca pessoal
2. **Compartilhamento**: Empreste livros para amigos e familiares
3. **Controle**: Saiba sempre onde estão seus livros
4. **Histórico**: Mantenha registro de todos os empréstimos

## 🔒 Segurança

- Dados armazenados localmente no navegador
- Cada usuário tem seus próprios dados isolados
- Validações no frontend
- Tratamento de erros

## 💡 Melhorias Futuras

- [ ] Integração com backend/banco de dados
- [ ] Foto de capa dos livros
- [ ] Sistema de categorias/tags
- [ ] Exportar dados (CSV/PDF)
- [ ] Notificações de atraso
- [ ] Estatísticas avançadas
- [ ] Modo escuro
- [ ] Busca por ISBN
- [ ] Integração com APIs de livros

## 📱 Responsividade

O sistema é totalmente responsivo com breakpoints:
- Mobile: Layout em coluna única
- Tablet: Grid de 2 colunas
- Desktop: Grid de 3 colunas

## 🎨 Paleta de Cores

- **Principal**: Roxo/Violeta/Índigo (`purple-600`, `violet-600`, `indigo-600`)
- **Sucesso**: Verde (`green-500`, `emerald-500`)
- **Atenção**: Âmbar/Laranja (`amber-500`, `orange-500`)
- **Info**: Azul/Ciano (`blue-500`, `cyan-500`)
- **Erro**: Vermelho (`red-500`)

## 🏆 Destaques

- ✅ **100% TypeScript** para type safety
- ✅ **Componentização** modular e reutilizável
- ✅ **Performance** otimizada com React hooks
- ✅ **Acessibilidade** com labels e aria-labels
- ✅ **UX moderna** com feedback visual constante
- ✅ **Design system** consistente

---

**Desenvolvido com ❤️ usando React + TypeScript + Tailwind CSS**

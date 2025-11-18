# 🔧 NOTAS TÉCNICAS - BookVault

## 📚 Arquitetura e Decisões Técnicas

### 🏗️ Estrutura de Componentes

#### Hierarquia
```
App (Root)
├── Login
├── Register
└── Dashboard
    ├── BooksTab
    ├── LoansTab
    └── ContactsTab
```

#### Fluxo de Dados
```
localStorage ↔ Component State ↔ UI
```

### 🎯 Padrões de Design

#### Component Pattern
```typescript
// Estrutura padrão de componente
export default function Component({ prop }: Props) {
  // 1. State
  const [state, setState] = useState();
  
  // 2. Effects
  useEffect(() => {}, []);
  
  // 3. Handlers
  const handleAction = () => {};
  
  // 4. Render helpers
  const helper = () => {};
  
  // 5. Return JSX
  return (<div>...</div>);
}
```

#### Props Pattern
```typescript
// Type-safe props
type ComponentProps = {
  userId: string;
  onAction?: () => void;
};
```

#### State Pattern
```typescript
// useState para dados locais
const [data, setData] = useState<Type[]>([]);

// useEffect para sincronizar
useEffect(() => {
  loadData();
}, [dependency]);
```

---

## 💾 Gerenciamento de Estado

### localStorage Keys
```typescript
// Estrutura de chaves
'users'       // Array de usuários
'books'       // Array de livros
'loans'       // Array de empréstimos
'contacts'    // Array de contatos
'currentUser' // Usuário atual logado
```

### Data Models
```typescript
// User
type User = {
  id: string;        // timestamp
  name: string;
  email: string;
  password: string;  // ⚠️ plain text (demo only)
}

// Book
type Book = {
  id: string;
  userId: string;
  title: string;
  author: string;
  genre: string;
  year: string;
  status: 'available' | 'borrowed';
}

// Loan
type Loan = {
  id: string;
  userId: string;
  bookId: string;
  contactId: string;
  loanDate: string;     // YYYY-MM-DD
  returnDate: string | null;
  status: 'active' | 'returned';
}

// Contact
type Contact = {
  id: string;
  userId: string;
  name: string;
  email: string;
}
```

### CRUD Operations Pattern
```typescript
// CREATE
const create = (item: Type) => {
  const all = JSON.parse(localStorage.getItem('key') || '[]');
  const newItem = { id: Date.now().toString(), ...item };
  all.push(newItem);
  localStorage.setItem('key', JSON.stringify(all));
};

// READ
const read = () => {
  const all = JSON.parse(localStorage.getItem('key') || '[]');
  return all.filter((item: Type) => item.userId === userId);
};

// UPDATE
const update = (id: string, data: Partial<Type>) => {
  const all = JSON.parse(localStorage.getItem('key') || '[]');
  const updated = all.map((item: Type) =>
    item.id === id ? { ...item, ...data } : item
  );
  localStorage.setItem('key', JSON.stringify(updated));
};

// DELETE
const delete = (id: string) => {
  const all = JSON.parse(localStorage.getItem('key') || '[]');
  const filtered = all.filter((item: Type) => item.id !== id);
  localStorage.setItem('key', JSON.stringify(filtered));
};
```

---

## 🎨 Design System

### Color Tokens
```typescript
// Primary
'purple-600'  // #9333ea
'violet-600'  // #8b5cf6
'indigo-600'  // #4f46e5

// Status
'green-500'   // Success
'amber-500'   // Warning
'red-500'     // Error
'blue-500'    // Info

// Neutral
'gray-50'     // Background
'gray-600'    // Text secondary
'gray-900'    // Text primary
```

### Spacing Scale
```typescript
// Tailwind spacing
2  = 0.5rem  = 8px
4  = 1rem    = 16px
6  = 1.5rem  = 24px
8  = 2rem    = 32px
12 = 3rem    = 48px
```

### Border Radius
```typescript
'rounded-lg'   // 0.5rem (8px)
'rounded-xl'   // 0.75rem (12px)
'rounded-2xl'  // 1rem (16px)
'rounded-full' // 9999px
```

### Shadows
```typescript
'shadow-sm'    // Small shadow
'shadow-lg'    // Large shadow
'shadow-xl'    // Extra large shadow
'shadow-2xl'   // 2X large shadow

// Colored shadows
'shadow-purple-500/30'  // Purple with 30% opacity
```

---

## 🔔 Toast Notifications

### Tipos
```typescript
// Success
toast.success('Título', {
  description: 'Descrição'
});

// Error
toast.error('Título', {
  description: 'Descrição'
});

// Info
toast.info('Título', {
  description: 'Descrição'
});

// Promise
toast.promise(
  promise,
  {
    loading: 'Carregando...',
    success: 'Sucesso!',
    error: 'Erro!'
  }
);
```

### Best Practices
```typescript
// ✅ Bom
toast.success('Livro adicionado!', {
  description: '"1984" foi adicionado à sua biblioteca.'
});

// ❌ Ruim
toast.success('Sucesso');
```

---

## ✅ Validações

### Email
```typescript
// HTML5 built-in
<Input type="email" required />
```

### Senha
```typescript
if (password.length < 6) {
  toast.error('Senha muito curta');
  return;
}

if (password !== confirmPassword) {
  toast.error('As senhas não coincidem');
  return;
}
```

### Ano
```typescript
<Input
  type="number"
  min="1000"
  max="2100"
  required
/>
```

### Data
```typescript
<Input
  type="date"
  max={new Date().toISOString().split('T')[0]}
  required
/>
```

### Dependências
```typescript
// Verificar antes de excluir
const hasActiveLoans = loans.some(
  loan => loan.contactId === id && loan.status === 'active'
);

if (hasActiveLoans) {
  toast.error('Não é possível excluir');
  return;
}
```

---

## 🎭 Animações

### Tailwind Animate
```typescript
// Fade in
'animate-in fade-in duration-500'

// Slide in
'slide-in-from-bottom-4'

// Custom transitions
'transition-all duration-300'
'transition-transform'
```

### Hover Effects
```typescript
// Scale
'group-hover:scale-110'

// Translate
'group-hover:translate-x-1'

// Opacity
'opacity-0 group-hover:opacity-100'
```

---

## 🔄 Sincronização

### Livro ↔ Empréstimo
```typescript
// Ao criar empréstimo
book.status = 'borrowed'

// Ao devolver
book.status = 'available'
loan.status = 'returned'
loan.returnDate = today
```

### Fluxo
```
1. User cria empréstimo
2. Book status → 'borrowed'
3. Loan criado como 'active'
4. User registra devolução
5. Book status → 'available'
6. Loan status → 'returned'
7. Loan returnDate → today
```

---

## 🛡️ Error Handling

### Try/Catch Pattern
```typescript
try {
  const data = JSON.parse(localStorage.getItem('key') || '[]');
  // operação
} catch (error) {
  console.error('Erro:', error);
  toast.error('Erro ao carregar dados');
}
```

### Safe Parsing
```typescript
// ✅ Safe
const users = JSON.parse(localStorage.getItem('users') || '[]');

// ❌ Unsafe
const users = JSON.parse(localStorage.getItem('users'));
```

---

## ⚡ Performance

### React Optimization
```typescript
// useEffect dependencies
useEffect(() => {
  loadData();
}, [userId]); // só recarrega se userId mudar

// Evitar re-renders
const memoizedValue = useMemo(() => {
  return expensiveCalculation();
}, [dependency]);
```

### localStorage
```typescript
// ✅ Carregar uma vez
useEffect(() => {
  const data = loadFromStorage();
  setState(data);
}, []);

// ❌ Carregar toda hora
const data = loadFromStorage(); // no render
```

---

## 🔍 Debugging

### Console Logs
```typescript
// Development only
console.log('Data loaded:', data);
console.error('Error:', error);
console.warn('Warning:', warning);
```

### localStorage Inspector
```javascript
// Chrome DevTools
Application → Local Storage → file://

// Ver tudo
Object.keys(localStorage).forEach(key => {
  console.log(key, localStorage.getItem(key));
});

// Limpar
localStorage.clear();
```

---

## 📦 Build & Deploy

### Considerações
```bash
# LocalStorage é por domínio
# file:// → dados locais
# localhost → dados locais
# meusite.com → dados do site

# Dados não transferem entre domínios
```

### Limitações
```
localStorage:
- ~5-10 MB de espaço
- Apenas strings
- Síncrono
- Sem criptografia
- Acessível por JavaScript
```

---

## 🚀 Melhorias Futuras

### Backend
```typescript
// Substituir localStorage por API
const api = {
  get: () => fetch('/api/books'),
  post: (data) => fetch('/api/books', { method: 'POST', body: data }),
  put: (id, data) => fetch(`/api/books/${id}`, { method: 'PUT', body: data }),
  delete: (id) => fetch(`/api/books/${id}`, { method: 'DELETE' })
};
```

### Authentication
```typescript
// JWT tokens
const token = localStorage.getItem('token');
headers: { 'Authorization': `Bearer ${token}` }
```

### Database
```sql
-- PostgreSQL schema example
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  password_hash VARCHAR(255)
);

CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  title VARCHAR(255),
  author VARCHAR(255),
  genre VARCHAR(100),
  year INTEGER,
  status VARCHAR(20)
);
```

---

## 🎓 Aprendizados

### React
- ✅ Hooks (useState, useEffect)
- ✅ Component lifecycle
- ✅ Props drilling
- ✅ Conditional rendering
- ✅ Event handlers

### TypeScript
- ✅ Type definitions
- ✅ Interfaces
- ✅ Generics
- ✅ Type safety
- ✅ Enums

### Tailwind
- ✅ Utility classes
- ✅ Responsive design
- ✅ Custom colors
- ✅ Animations
- ✅ Gradients

### UX
- ✅ Loading states
- ✅ Error handling
- ✅ Feedback visual
- ✅ Validações
- ✅ Empty states

---

## 📚 Recursos

### Documentação
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Lucide Icons](https://lucide.dev)
- [Sonner](https://sonner.emilkowal.ski)

### Ferramentas
- VS Code
- Chrome DevTools
- React DevTools
- TypeScript Compiler

---

**💡 Dica Final**: Este projeto é uma ótima base para aprender React, TypeScript e Tailwind. Use-o como portfólio ou ponto de partida para projetos maiores!

*Happy Coding! 🚀*

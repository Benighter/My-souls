# Development Guide - Soul Tracker

## 🛠️ Development Setup

### Prerequisites
- Node.js v16+ installed
- Code editor (VS Code recommended)
- Git (optional)

### Recommended VS Code Extensions
- ESLint
- Prettier
- TypeScript and JavaScript Language Features
- SCSS IntelliSense
- Path Intellisense

## 📁 Project Structure Explained

### `/src/components/`
Reusable UI components that can be used across different pages.

**When to add a new component:**
- When you need the same UI element in multiple places
- When a component becomes too complex and needs to be broken down
- When you want to create a reusable pattern

**Example: Adding a new component**
```typescript
// src/components/Modal/Modal.tsx
import React from 'react';
import './Modal.scss';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

export default Modal;
```

### `/src/pages/`
Full page components that represent different routes.

**When to add a new page:**
- When you need a new route/URL
- When creating a distinct section of the app

### `/src/services/`
Business logic and data operations.

**When to add a new service:**
- When you need to interact with a new data source
- When you have complex business logic that doesn't belong in components

**Example: Adding a new service**
```typescript
// src/services/analyticsService.ts
import { SoulRecord } from '../types';
import { soulRecordService } from './soulRecordService';

class AnalyticsService {
  getMonthlyAverage(userId: string): number {
    const records = soulRecordService.getUserRecords(userId);
    if (records.length === 0) return 0;
    
    const total = records.reduce((sum, record) => sum + record.count, 0);
    return Math.round(total / records.length);
  }
  
  getHighestMonth(userId: string): SoulRecord | null {
    const records = soulRecordService.getUserRecords(userId);
    if (records.length === 0) return null;
    
    return records.reduce((highest, record) => 
      record.count > highest.count ? record : highest
    );
  }
}

export const analyticsService = new AnalyticsService();
```

### `/src/types/`
TypeScript type definitions.

**When to add new types:**
- When creating new data structures
- When defining component props
- When defining API responses (future)

### `/src/utils/`
Helper functions and utilities.

**When to add utilities:**
- When you have pure functions used in multiple places
- When you need to format or transform data

## 🎨 Styling Guide

### Using SCSS Variables

All colors, spacing, and other design tokens are in `src/styles/variables.scss`.

**Example: Using variables in a component**
```scss
// src/components/MyComponent/MyComponent.scss
@import '../../styles/variables.scss';

.my-component {
  padding: $spacing-md;
  background-color: $bg-primary;
  border-radius: $radius-lg;
  
  &:hover {
    background-color: $bg-secondary;
  }
}
```

### Mobile-First Approach

Always write styles for mobile first, then add media queries for larger screens.

```scss
.my-component {
  // Mobile styles (default)
  padding: 16px;
  font-size: 14px;
  
  // Tablet and up
  @media (min-width: $breakpoint-md) {
    padding: 24px;
    font-size: 16px;
  }
  
  // Desktop and up
  @media (min-width: $breakpoint-lg) {
    padding: 32px;
    font-size: 18px;
  }
}
```

## 🔧 Common Development Tasks

### Adding a New Feature

1. **Plan the feature**
   - What data do you need?
   - What components are needed?
   - What services are needed?

2. **Create types** (if needed)
   ```typescript
   // src/types/index.ts
   export interface Goal {
     id: string;
     userId: string;
     monthlyTarget: number;
     createdAt: string;
   }
   ```

3. **Create service** (if needed)
   ```typescript
   // src/services/goalService.ts
   ```

4. **Create components**
   ```typescript
   // src/components/GoalCard/GoalCard.tsx
   ```

5. **Add to page**
   ```typescript
   // src/pages/Dashboard/Dashboard.tsx
   ```

### Adding a New Page

1. **Create page component**
   ```bash
   src/pages/Analytics/
   ├── Analytics.tsx
   └── Analytics.scss
   ```

2. **Add route**
   ```typescript
   // src/routes/AppRoutes.tsx
   import Analytics from '../pages/Analytics/Analytics';
   
   // In Routes component:
   <Route
     path="/analytics"
     element={
       <ProtectedRoute>
         <Analytics />
       </ProtectedRoute>
     }
   />
   ```

3. **Add navigation** (if needed)
   ```typescript
   // In Dashboard or wherever
   <Button onClick={() => navigate('/analytics')}>
     View Analytics
   </Button>
   ```

### Modifying Existing Components

1. **Check TypeScript types** - Update props interface if needed
2. **Update component logic**
3. **Update styles**
4. **Test in browser**

## 🐛 Debugging Tips

### Common Issues

**Issue: Component not rendering**
- Check if it's exported correctly
- Check if it's imported correctly
- Check React DevTools

**Issue: Styles not applying**
- Check if SCSS file is imported
- Check class name spelling
- Check browser DevTools

**Issue: Data not persisting**
- Check localStorage in DevTools → Application → Local Storage
- Check if service methods are being called
- Check for console errors

### Using Browser DevTools

1. **Console** - View errors and logs
2. **Elements** - Inspect HTML and CSS
3. **Application** - View localStorage
4. **Network** - View API calls (future)
5. **React DevTools** - Inspect React components

## 📦 Adding Dependencies

### Installing a Package

```bash
npm install package-name
```

### Installing Dev Dependencies

```bash
npm install -D package-name
```

### Common Packages You Might Add

- `date-fns` - Date manipulation
- `recharts` - Charts and graphs
- `react-icons` - Icon library
- `framer-motion` - Animations
- `react-hook-form` - Form management

## 🔄 Migrating to Firebase

### Step 1: Install Firebase

```bash
npm install firebase
```

### Step 2: Create Firebase Config

```typescript
// src/config/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

### Step 3: Update Auth Service

Replace localStorage auth with Firebase Auth:

```typescript
// src/services/authService.ts
import { auth } from '../config/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut 
} from 'firebase/auth';

// Update methods to use Firebase Auth
```

### Step 4: Update Storage Service

Replace localStorage with Firestore:

```typescript
// src/services/storageService.ts
import { db } from '../config/firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where 
} from 'firebase/firestore';

// Update methods to use Firestore
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] Register new user
- [ ] Login with correct credentials
- [ ] Login with incorrect credentials
- [ ] Add soul record
- [ ] Edit soul record (if implemented)
- [ ] Delete soul record
- [ ] Logout
- [ ] Test on mobile device
- [ ] Test on different browsers

### Future: Automated Testing

Consider adding:
- Jest for unit tests
- React Testing Library for component tests
- Cypress or Playwright for E2E tests

## 📝 Code Style Guidelines

### TypeScript
- Use interfaces for object shapes
- Use types for unions and primitives
- Always type function parameters and return values
- Avoid `any` type

### React
- Use functional components
- Use hooks (useState, useEffect, etc.)
- Keep components small and focused
- Extract complex logic to custom hooks

### SCSS
- Use BEM naming convention
- Use variables for colors and spacing
- Keep selectors shallow (max 3 levels)
- Mobile-first media queries

## 🚀 Performance Tips

1. **Lazy load routes** (future enhancement)
2. **Memoize expensive calculations** with `useMemo`
3. **Prevent unnecessary re-renders** with `React.memo`
4. **Optimize images** - use WebP format
5. **Code splitting** - split large bundles

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [SCSS Documentation](https://sass-lang.com/documentation/)
- [React Router](https://reactrouter.com/)

---

Happy coding! 🎉


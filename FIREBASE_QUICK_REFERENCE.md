# 🔥 Firebase Quick Reference Guide

## Service Methods Reference

### 🔐 AuthService (`src/services/authService.ts`)

#### Register User
```typescript
const result = await authService.register({
  email: 'user@example.com',
  password: 'password123',
  confirmPassword: 'password123',
  name: 'John Doe'
});

if (result.success) {
  console.log('User registered:', result.user);
} else {
  console.error('Error:', result.error);
}
```

#### Login User
```typescript
const result = await authService.login({
  email: 'user@example.com',
  password: 'password123'
});

if (result.success) {
  console.log('User logged in:', result.user);
}
```

#### Logout User
```typescript
await authService.logout();
```

#### Update Profile
```typescript
const result = await authService.updateUserProfile(userId, {
  name: 'New Name',
  profilePicture: 'base64string...'
});

if (result.success) {
  console.log('Profile updated:', result.user);
}
```

#### Get Current User
```typescript
const user = authService.getCurrentUser();
// Returns User | null
```

---

### 📊 SoulRecordService (`src/services/soulRecordService.ts`)

#### Get All User Records
```typescript
const records = await soulRecordService.getUserRecords(userId);
// Returns: Promise<SoulRecord[]>
```

#### Get Records by Month
```typescript
const records = await soulRecordService.getRecordsByMonth(userId, '2025-01');
// Returns: Promise<SoulRecord[]>
```

#### Create Record
```typescript
const record = await soulRecordService.createRecord(userId, {
  dateWon: '2025-01-15',
  firstName: 'John',
  surname: 'Doe',
  contactNumber: '+1234567890',
  residence: 'Building A',
  roomNumber: '101',
  homeAddress: '123 Main St',
  profilePicture: 'base64string...'
});
// Returns: Promise<SoulRecord>
```

#### Update Record
```typescript
const updatedRecord = await soulRecordService.updateRecord(recordId, {
  dateWon: '2025-01-16',
  firstName: 'Jane',
  surname: 'Doe'
  // ... other fields
});
// Returns: Promise<SoulRecord | null>
```

#### Delete Record
```typescript
await soulRecordService.deleteRecord(recordId);
// Returns: Promise<void>
```

#### Get Total Souls Count
```typescript
const total = await soulRecordService.getTotalSouls(userId);
// Returns: Promise<number>
```

#### Get Month Souls Count
```typescript
const count = await soulRecordService.getMonthSouls(userId, '2025-01');
// Returns: Promise<number>
```

#### Get Sorted Records
```typescript
const sorted = await soulRecordService.getSortedRecords(userId);
// Returns: Promise<SoulRecord[]> - sorted by month (newest first)
```

---

### 🗄️ FirestoreService (`src/services/firestoreService.ts`)

#### Save User Profile
```typescript
await firestoreService.saveUserProfile(userId, {
  email: 'user@example.com',
  name: 'John Doe',
  createdAt: new Date().toISOString(),
  profilePicture: 'base64string...'
});
```

#### Get User Profile
```typescript
const user = await firestoreService.getUserProfile(userId);
// Returns: Promise<User | null>
```

#### Update User Profile
```typescript
await firestoreService.updateUserProfile(userId, {
  name: 'New Name',
  profilePicture: 'base64string...'
});
```

#### Create Soul Record
```typescript
await firestoreService.createSoulRecord(record);
```

#### Get User Soul Records
```typescript
const records = await firestoreService.getUserSoulRecords(userId);
// Returns: Promise<SoulRecord[]>
```

#### Get Soul Record by ID
```typescript
const record = await firestoreService.getSoulRecord(recordId);
// Returns: Promise<SoulRecord | null>
```

#### Update Soul Record
```typescript
await firestoreService.updateSoulRecord(recordId, {
  firstName: 'Updated Name'
});
```

#### Delete Soul Record
```typescript
await firestoreService.deleteSoulRecord(recordId);
```

#### Get Soul Records by Month
```typescript
const records = await firestoreService.getSoulRecordsByMonth(userId, '2025-01');
// Returns: Promise<SoulRecord[]>
```

---

## 🎣 React Hooks

### useAuth Hook

```typescript
import { useAuth } from '../../context/AuthContext';

const MyComponent = () => {
  const { user, isAuthenticated, login, register, logout, updateUser, loading } = useAuth();

  // user: User | null
  // isAuthenticated: boolean
  // login: (email: string, password: string) => Promise<boolean>
  // register: (email: string, password: string, name: string) => Promise<boolean>
  // logout: () => Promise<void>
  // updateUser: (user: User) => void
  // loading: boolean

  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : isAuthenticated ? (
        <p>Welcome, {user?.name}!</p>
      ) : (
        <p>Please login</p>
      )}
    </div>
  );
};
```

---

## 📝 Type Definitions

### User
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  profilePicture?: string; // base64 encoded image
  createdAt: string;
}
```

### SoulRecord
```typescript
interface SoulRecord {
  id: string;
  userId: string;
  dateWon: string; // ISO date string
  profilePicture?: string; // base64 encoded image
  firstName?: string;
  surname?: string;
  contactNumber?: string;
  residence?: string;
  roomNumber?: string;
  homeAddress?: string;
  month: string; // Format: YYYY-MM
  year: number;
  monthName: string; // e.g., "January"
  createdAt: string;
  updatedAt: string;
}
```

### SoulRecordFormData
```typescript
interface SoulRecordFormData {
  dateWon: string;
  profilePicture?: string;
  firstName?: string;
  surname?: string;
  contactNumber?: string;
  residence?: string;
  roomNumber?: string;
  homeAddress?: string;
}
```

---

## 🔥 Firebase Config

### Location
`src/config/firebase.ts`

### Exports
```typescript
export const auth: Auth;        // Firebase Authentication instance
export const db: Firestore;     // Firestore Database instance
```

### Usage
```typescript
import { auth, db } from '../config/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';

// Use auth for authentication
await signInWithEmailAndPassword(auth, email, password);

// Use db for Firestore operations
const querySnapshot = await getDocs(collection(db, 'users'));
```

---

## ⚠️ Important Notes

### 1. All Service Methods are Async
```typescript
// ❌ Wrong
const records = soulRecordService.getUserRecords(userId);

// ✅ Correct
const records = await soulRecordService.getUserRecords(userId);
```

### 2. Error Handling
```typescript
try {
  const records = await soulRecordService.getUserRecords(userId);
  console.log('Records:', records);
} catch (error) {
  console.error('Error loading records:', error);
  // Show error message to user
}
```

### 3. Auth State Listener
The `AuthContext` automatically listens to Firebase auth state changes using `onAuthStateChanged()`. You don't need to manually manage auth state.

### 4. Profile Picture Storage
Currently, profile pictures are stored as base64 strings in Firestore. For production, consider using Firebase Storage for better performance.

---

## 🚀 Common Patterns

### Loading Records in Component
```typescript
const [records, setRecords] = useState<SoulRecord[]>([]);
const [loading, setLoading] = useState(true);
const { user } = useAuth();

useEffect(() => {
  const loadRecords = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const data = await soulRecordService.getUserRecords(user.id);
      setRecords(data);
    } catch (error) {
      console.error('Error loading records:', error);
    } finally {
      setLoading(false);
    }
  };

  loadRecords();
}, [user]);
```

### Creating a Record
```typescript
const handleSubmit = async (formData: SoulRecordFormData) => {
  if (!user) return;

  try {
    const newRecord = await soulRecordService.createRecord(user.id, formData);
    console.log('Record created:', newRecord);
    
    // Reload records
    const updatedRecords = await soulRecordService.getUserRecords(user.id);
    setRecords(updatedRecords);
  } catch (error) {
    console.error('Error creating record:', error);
  }
};
```

### Updating Profile
```typescript
const handleProfileUpdate = async () => {
  if (!user) return;

  try {
    const result = await authService.updateUserProfile(user.id, {
      name: newName,
      profilePicture: newProfilePicture
    });

    if (result.success && result.user) {
      updateUser(result.user); // Update AuthContext
      console.log('Profile updated successfully');
    }
  } catch (error) {
    console.error('Error updating profile:', error);
  }
};
```

---

## 📚 Additional Resources

- **Firebase Console:** https://console.firebase.google.com/
- **Firestore Data Viewer:** Console → Firestore Database
- **Authentication Users:** Console → Authentication → Users
- **Security Rules:** Console → Firestore Database → Rules


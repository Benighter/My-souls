// User type definition
export interface User {
  id: string;
  email: string;
  name: string;
  profilePicture?: string; // base64 encoded image
  createdAt: string;
}

// Soul record type definition
export interface SoulRecord {
  id: string;
  userId: string;

  // Required fields
  dateWon: string; // ISO date string of when the soul was won

  // Optional person details
  profilePicture?: string; // base64 encoded image
  firstName?: string;
  surname?: string;
  contactNumber?: string;
  residence?: string; // Building name
  roomNumber?: string;
  homeAddress?: string;

  // Metadata
  month: string; // Format: YYYY-MM
  year: number;
  monthName: string; // e.g., "January", "February"
  createdAt: string;
  updatedAt: string;
}

// Soul record form data
export interface SoulRecordFormData {
  dateWon: string;
  profilePicture?: string;
  firstName?: string;
  surname?: string;
  contactNumber?: string;
  residence?: string;
  roomNumber?: string;
  homeAddress?: string;
}

// Authentication context type
export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateUser: (user: User) => void;
  loading: boolean;
}

// Form validation errors
export interface FormErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  name?: string;
  count?: string;
}

// Login credentials
export interface LoginCredentials {
  email: string;
  password: string;
}

// Registration data
export interface RegisterData {
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
}

// Storage keys - DEPRECATED: Now using Firebase/Firestore
// Kept for reference only
export enum StorageKeys {
  USERS = 'soul_tracker_users',
  CURRENT_USER = 'soul_tracker_current_user',
  SOUL_RECORDS = 'soul_tracker_soul_records'
}

// User stored in localStorage - DEPRECATED: Now using Firebase Auth
// Kept for reference only
export interface StoredUser extends User {
  passwordHash: string;
}

// Profile update data
export interface ProfileUpdateData {
  name?: string;
  email?: string;
  profilePicture?: string;
}

// Password update data
export interface PasswordUpdateData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}


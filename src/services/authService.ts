import { User, LoginCredentials, RegisterData } from '../types';
import { auth } from '../config/firebase';
import { firestoreService } from './firestoreService';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User as FirebaseUser
} from 'firebase/auth';

/**
 * Authentication service using Firebase Authentication
 */
class AuthService {
  /**
   * Convert Firebase user to app User type
   */
  private firebaseUserToUser(firebaseUser: FirebaseUser): User {
    return {
      id: firebaseUser.uid,
      email: firebaseUser.email || '',
      name: firebaseUser.displayName || '',
      createdAt: firebaseUser.metadata.creationTime || new Date().toISOString(),
      profilePicture: firebaseUser.photoURL || undefined
    };
  }

  /**
   * Register new user
   */
  async register(data: RegisterData): Promise<{ success: boolean; error?: string; user?: User }> {
    const { email, password, name } = data;

    // Validate password
    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters long' };
    }

    // Validate name
    if (name.trim().length < 2) {
      return { success: false, error: 'Name must be at least 2 characters long' };
    }

    try {
      // Create user with Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // Update user profile with display name
      await updateProfile(userCredential.user, {
        displayName: name.trim()
      });

      // Convert to app User type
      const user = this.firebaseUserToUser(userCredential.user);

      // Save user profile to Firestore
      try {
        await firestoreService.saveUserProfile(user.id, {
          email: user.email,
          name: user.name,
          createdAt: user.createdAt,
          profilePicture: user.profilePicture
        });
        console.log('✅ User profile saved to Firestore');
      } catch (firestoreError) {
        console.error('⚠️ Failed to save user profile to Firestore:', firestoreError);
        // Don't fail registration if Firestore save fails
      }

      return { success: true, user };
    } catch (error: any) {
      console.error('Registration error:', error);

      // Handle specific Firebase errors
      if (error.code === 'auth/email-already-in-use') {
        return { success: false, error: 'User with this email already exists' };
      } else if (error.code === 'auth/invalid-email') {
        return { success: false, error: 'Invalid email format' };
      } else if (error.code === 'auth/weak-password') {
        return { success: false, error: 'Password is too weak' };
      }

      return { success: false, error: 'Failed to register user' };
    }
  }

  /**
   * Login user
   */
  async login(credentials: LoginCredentials): Promise<{ success: boolean; error?: string; user?: User }> {
    const { email, password } = credentials;

    try {
      // Sign in with Firebase Authentication
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      // Convert to app User type
      const user = this.firebaseUserToUser(userCredential.user);

      return { success: true, user };
    } catch (error: any) {
      console.error('Login error:', error);

      // Handle specific Firebase errors
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        return { success: false, error: 'Invalid email or password' };
      } else if (error.code === 'auth/invalid-email') {
        return { success: false, error: 'Invalid email format' };
      } else if (error.code === 'auth/too-many-requests') {
        return { success: false, error: 'Too many failed attempts. Please try again later.' };
      }

      return { success: false, error: 'Failed to login' };
    }
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  }

  /**
   * Get current user
   */
  getCurrentUser(): User | null {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) return null;

    return this.firebaseUserToUser(firebaseUser);
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return auth.currentUser !== null;
  }

  /**
   * Update user profile
   */
  async updateUserProfile(userId: string, updates: { name?: string; email?: string; profilePicture?: string }): Promise<{ success: boolean; error?: string; user?: User }> {
    try {
      const currentUser = auth.currentUser;

      if (!currentUser || currentUser.uid !== userId) {
        return { success: false, error: 'User not found or not authenticated' };
      }

      // Update Firebase profile
      const profileUpdates: { displayName?: string; photoURL?: string } = {};

      if (updates.name !== undefined) {
        profileUpdates.displayName = updates.name;
      }

      if (updates.profilePicture !== undefined) {
        profileUpdates.photoURL = updates.profilePicture;
      }

      if (Object.keys(profileUpdates).length > 0) {
        await updateProfile(currentUser, profileUpdates);
      }

      // Note: Email updates require re-authentication in Firebase
      // This would need to be handled separately with updateEmail() and reauthentication
      if (updates.email) {
        return { success: false, error: 'Email updates require re-authentication. Please contact support.' };
      }

      // Update Firestore profile
      try {
        await firestoreService.updateUserProfile(userId, updates);
        console.log('✅ User profile updated in Firestore');
      } catch (firestoreError) {
        console.error('⚠️ Failed to update user profile in Firestore:', firestoreError);
        // Don't fail the update if Firestore update fails
      }

      // Return updated user
      const user = this.firebaseUserToUser(currentUser);
      return { success: true, user };
    } catch (error: any) {
      console.error('Profile update error:', error);
      return { success: false, error: 'Failed to update profile' };
    }
  }

  /**
   * Update user password
   * Note: In Firebase, password updates require re-authentication
   */
  async updatePassword(userId: string, _currentPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
    try {
      const currentUser = auth.currentUser;

      if (!currentUser || currentUser.uid !== userId) {
        return { success: false, error: 'User not found or not authenticated' };
      }

      // Validate new password
      if (newPassword.length < 6) {
        return { success: false, error: 'New password must be at least 6 characters long' };
      }

      // Note: Password updates in Firebase require re-authentication
      // This should be handled with reauthenticateWithCredential before calling updatePassword
      return { success: false, error: 'Password updates require re-authentication. Please log out and use password reset.' };
    } catch (error) {
      console.error('Password update error:', error);
      return { success: false, error: 'Failed to update password' };
    }
  }
}

// Export singleton instance
export const authService = new AuthService();


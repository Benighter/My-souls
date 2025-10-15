import { StorageKeys, StoredUser, SoulRecord, User } from '../types';

/**
 * Generic localStorage service with type safety
 */
class StorageService {
  /**
   * Get item from localStorage
   */
  private getItem<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error getting item from localStorage: ${key}`, error);
      return null;
    }
  }

  /**
   * Set item in localStorage
   */
  private setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting item in localStorage: ${key}`, error);
    }
  }

  /**
   * Remove item from localStorage
   */
  private removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing item from localStorage: ${key}`, error);
    }
  }

  // ===== User Management =====

  /**
   * Get all users
   */
  getUsers(): StoredUser[] {
    return this.getItem<StoredUser[]>(StorageKeys.USERS) || [];
  }

  /**
   * Save users array
   */
  saveUsers(users: StoredUser[]): void {
    this.setItem(StorageKeys.USERS, users);
  }

  /**
   * Get user by email
   */
  getUserByEmail(email: string): StoredUser | null {
    const users = this.getUsers();
    return users.find(user => user.email.toLowerCase() === email.toLowerCase()) || null;
  }

  /**
   * Get user by ID
   */
  getUserById(id: string): StoredUser | null {
    const users = this.getUsers();
    return users.find(user => user.id === id) || null;
  }

  /**
   * Add new user
   */
  addUser(user: StoredUser): void {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
  }

  /**
   * Get current logged-in user
   */
  getCurrentUser(): User | null {
    return this.getItem<User>(StorageKeys.CURRENT_USER);
  }

  /**
   * Set current logged-in user
   */
  setCurrentUser(user: User): void {
    this.setItem(StorageKeys.CURRENT_USER, user);
  }

  /**
   * Clear current user (logout)
   */
  clearCurrentUser(): void {
    this.removeItem(StorageKeys.CURRENT_USER);
  }

  /**
   * Update user profile (name, email, profilePicture)
   */
  updateUserProfile(userId: string, updates: { name?: string; email?: string; profilePicture?: string }): StoredUser | null {
    const users = this.getUsers();
    const userIndex = users.findIndex(user => user.id === userId);

    if (userIndex === -1) return null;

    // Update user in users array
    users[userIndex] = {
      ...users[userIndex],
      ...updates
    };

    this.saveUsers(users);

    // Update current user if it's the same user
    const currentUser = this.getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      const { passwordHash: _, ...userWithoutPassword } = users[userIndex];
      this.setCurrentUser(userWithoutPassword);
      return users[userIndex];
    }

    return users[userIndex];
  }

  /**
   * Update user password
   */
  updateUserPassword(userId: string, newPasswordHash: string): boolean {
    const users = this.getUsers();
    const userIndex = users.findIndex(user => user.id === userId);

    if (userIndex === -1) return false;

    users[userIndex].passwordHash = newPasswordHash;
    this.saveUsers(users);
    return true;
  }

  // ===== Soul Records Management =====

  /**
   * Get all soul records
   */
  getAllSoulRecords(): SoulRecord[] {
    return this.getItem<SoulRecord[]>(StorageKeys.SOUL_RECORDS) || [];
  }

  /**
   * Get soul records for a specific user
   */
  getUserSoulRecords(userId: string): SoulRecord[] {
    const allRecords = this.getAllSoulRecords();
    return allRecords.filter(record => record.userId === userId);
  }

  /**
   * Get soul record for a specific user and month
   */
  getSoulRecordByMonth(userId: string, month: string): SoulRecord | null {
    const userRecords = this.getUserSoulRecords(userId);
    return userRecords.find(record => record.month === month) || null;
  }

  /**
   * Add or update soul record
   */
  saveSoulRecord(record: SoulRecord): void {
    console.log('💿 storageService: saveSoulRecord called');
    console.log('💿 storageService: Record to save:', {
      id: record.id,
      firstName: record.firstName,
      surname: record.surname,
      hasProfilePicture: !!record.profilePicture,
      profilePictureLength: record.profilePicture?.length || 0,
      profilePicturePreview: record.profilePicture?.substring(0, 50)
    });

    const allRecords = this.getAllSoulRecords();
    const existingIndex = allRecords.findIndex(r => r.id === record.id);

    if (existingIndex >= 0) {
      console.log('🔄 storageService: Updating existing record at index', existingIndex);
      // Update existing record
      allRecords[existingIndex] = {
        ...record,
        updatedAt: new Date().toISOString()
      };
    } else {
      console.log('➕ storageService: Adding new record');
      // Add new record
      allRecords.push(record);
    }

    console.log('💾 storageService: Saving to localStorage');
    this.setItem(StorageKeys.SOUL_RECORDS, allRecords);

    // Verify it was saved
    const savedRecords = this.getAllSoulRecords();
    const savedRecord = savedRecords.find(r => r.id === record.id);
    console.log('✅ storageService: Verification - Record saved:', {
      found: !!savedRecord,
      hasProfilePicture: !!savedRecord?.profilePicture,
      profilePictureLength: savedRecord?.profilePicture?.length || 0
    });
  }

  /**
   * Delete soul record
   */
  deleteSoulRecord(recordId: string): void {
    console.log('🗑️ storageService: deleteSoulRecord called');
    console.log('🗑️ storageService: Record ID to delete:', recordId);

    const allRecords = this.getAllSoulRecords();
    console.log('📊 storageService: Total records before deletion:', allRecords.length);

    const recordToDelete = allRecords.find(r => r.id === recordId);
    if (recordToDelete) {
      console.log('✅ storageService: Found record to delete:', {
        id: recordToDelete.id,
        firstName: recordToDelete.firstName,
        surname: recordToDelete.surname
      });
    } else {
      console.warn('⚠️ storageService: Record not found with ID:', recordId);
    }

    const filteredRecords = allRecords.filter(record => record.id !== recordId);
    console.log('📊 storageService: Total records after filtering:', filteredRecords.length);
    console.log('📊 storageService: Records removed:', allRecords.length - filteredRecords.length);

    this.setItem(StorageKeys.SOUL_RECORDS, filteredRecords);

    // Verify deletion
    const verifyRecords = this.getAllSoulRecords();
    const stillExists = verifyRecords.find(r => r.id === recordId);
    if (stillExists) {
      console.error('❌ storageService: DELETION FAILED - Record still exists!');
    } else {
      console.log('✅ storageService: Deletion verified - Record successfully removed');
      console.log('📊 storageService: Final record count:', verifyRecords.length);
    }
  }

  /**
   * Clear all data (for testing purposes)
   */
  clearAll(): void {
    this.removeItem(StorageKeys.USERS);
    this.removeItem(StorageKeys.CURRENT_USER);
    this.removeItem(StorageKeys.SOUL_RECORDS);
  }
}

// Export singleton instance
export const storageService = new StorageService();


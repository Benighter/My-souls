import { db } from '../config/firebase';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  Timestamp,
  DocumentData
} from 'firebase/firestore';
import { User, SoulRecord } from '../types';

/**
 * Firestore Service for database operations
 */
class FirestoreService {
  // Collection names
  private readonly USERS_COLLECTION = 'users';
  private readonly SOUL_RECORDS_COLLECTION = 'soulRecords';

  // ===== User Profile Management =====

  /**
   * Create or update user profile in Firestore
   */
  async saveUserProfile(userId: string, userData: Omit<User, 'id'>): Promise<void> {
    try {
      const userRef = doc(db, this.USERS_COLLECTION, userId);
      await setDoc(userRef, {
        ...userData,
        updatedAt: Timestamp.now()
      }, { merge: true });
      console.log('✅ User profile saved to Firestore:', userId);
    } catch (error) {
      console.error('Error saving user profile to Firestore:', error);
      throw error;
    }
  }

  /**
   * Get user profile from Firestore
   */
  async getUserProfile(userId: string): Promise<User | null> {
    try {
      const userRef = doc(db, this.USERS_COLLECTION, userId);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const data = userSnap.data();
        return {
          id: userId,
          email: data.email,
          name: data.name,
          profilePicture: data.profilePicture,
          createdAt: data.createdAt
        };
      }

      return null;
    } catch (error) {
      console.error('Error getting user profile from Firestore:', error);
      throw error;
    }
  }

  /**
   * Update user profile in Firestore
   */
  async updateUserProfile(userId: string, updates: { name?: string; email?: string; profilePicture?: string }): Promise<void> {
    try {
      const userRef = doc(db, this.USERS_COLLECTION, userId);
      await updateDoc(userRef, {
        ...updates,
        updatedAt: Timestamp.now()
      });
      console.log('✅ User profile updated in Firestore:', userId);
    } catch (error) {
      console.error('Error updating user profile in Firestore:', error);
      throw error;
    }
  }

  // ===== Soul Records Management =====

  /**
   * Create a new soul record in Firestore
   */
  async createSoulRecord(record: SoulRecord): Promise<void> {
    try {
      const recordRef = doc(db, this.SOUL_RECORDS_COLLECTION, record.id);
      await setDoc(recordRef, {
        ...record,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt
      });
      console.log('✅ Soul record created in Firestore:', record.id);
    } catch (error) {
      console.error('Error creating soul record in Firestore:', error);
      throw error;
    }
  }

  /**
   * Get all soul records for a user
   */
  async getUserSoulRecords(userId: string): Promise<SoulRecord[]> {
    try {
      const recordsRef = collection(db, this.SOUL_RECORDS_COLLECTION);
      const q = query(recordsRef, where('userId', '==', userId));
      const querySnapshot = await getDocs(q);

      const records: SoulRecord[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data() as DocumentData;
        records.push({
          id: doc.id,
          userId: data.userId,
          dateWon: data.dateWon,
          profilePicture: data.profilePicture,
          firstName: data.firstName,
          surname: data.surname,
          contactNumber: data.contactNumber,
          residence: data.residence,
          roomNumber: data.roomNumber,
          homeAddress: data.homeAddress,
          month: data.month,
          year: data.year,
          monthName: data.monthName,
          createdAt: data.createdAt,
          updatedAt: data.updatedAt
        });
      });

      console.log(`✅ Retrieved ${records.length} soul records for user ${userId}`);
      return records;
    } catch (error) {
      console.error('Error getting user soul records from Firestore:', error);
      throw error;
    }
  }

  /**
   * Get a specific soul record by ID
   */
  async getSoulRecord(recordId: string): Promise<SoulRecord | null> {
    try {
      const recordRef = doc(db, this.SOUL_RECORDS_COLLECTION, recordId);
      const recordSnap = await getDoc(recordRef);

      if (recordSnap.exists()) {
        const data = recordSnap.data();
        return {
          id: recordSnap.id,
          userId: data.userId,
          dateWon: data.dateWon,
          profilePicture: data.profilePicture,
          firstName: data.firstName,
          surname: data.surname,
          contactNumber: data.contactNumber,
          residence: data.residence,
          roomNumber: data.roomNumber,
          homeAddress: data.homeAddress,
          month: data.month,
          year: data.year,
          monthName: data.monthName,
          createdAt: data.createdAt,
          updatedAt: data.updatedAt
        };
      }

      return null;
    } catch (error) {
      console.error('Error getting soul record from Firestore:', error);
      throw error;
    }
  }

  /**
   * Update a soul record in Firestore
   */
  async updateSoulRecord(recordId: string, updates: Partial<SoulRecord>): Promise<void> {
    try {
      const recordRef = doc(db, this.SOUL_RECORDS_COLLECTION, recordId);
      await updateDoc(recordRef, {
        ...updates,
        updatedAt: new Date().toISOString()
      });
      console.log('✅ Soul record updated in Firestore:', recordId);
    } catch (error) {
      console.error('Error updating soul record in Firestore:', error);
      throw error;
    }
  }

  /**
   * Delete a soul record from Firestore
   */
  async deleteSoulRecord(recordId: string): Promise<void> {
    try {
      const recordRef = doc(db, this.SOUL_RECORDS_COLLECTION, recordId);
      await deleteDoc(recordRef);
      console.log('✅ Soul record deleted from Firestore:', recordId);
    } catch (error) {
      console.error('Error deleting soul record from Firestore:', error);
      throw error;
    }
  }

  /**
   * Get soul records for a specific month
   */
  async getSoulRecordsByMonth(userId: string, month: string): Promise<SoulRecord[]> {
    try {
      const recordsRef = collection(db, this.SOUL_RECORDS_COLLECTION);
      const q = query(
        recordsRef,
        where('userId', '==', userId),
        where('month', '==', month)
      );
      const querySnapshot = await getDocs(q);

      const records: SoulRecord[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data() as DocumentData;
        records.push({
          id: doc.id,
          userId: data.userId,
          dateWon: data.dateWon,
          profilePicture: data.profilePicture,
          firstName: data.firstName,
          surname: data.surname,
          contactNumber: data.contactNumber,
          residence: data.residence,
          roomNumber: data.roomNumber,
          homeAddress: data.homeAddress,
          month: data.month,
          year: data.year,
          monthName: data.monthName,
          createdAt: data.createdAt,
          updatedAt: data.updatedAt
        });
      });

      console.log(`✅ Retrieved ${records.length} soul records for user ${userId} in month ${month}`);
      return records;
    } catch (error) {
      console.error('Error getting soul records by month from Firestore:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const firestoreService = new FirestoreService();


import { SoulRecord, SoulRecordFormData } from '../types';
import { firestoreService } from './firestoreService';
import firebaseStorageService from './firebaseStorageService';
import { parseMonth } from '../utils/dateUtils';

/**
 * Soul Record Service - Now using Firestore
 */
class SoulRecordService {
  /**
   * Generate unique record ID
   */
  private generateRecordId(): string {
    return `record_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Get all records for a user
   */
  async getUserRecords(userId: string): Promise<SoulRecord[]> {
    try {
      return await firestoreService.getUserSoulRecords(userId);
    } catch (error) {
      console.error('Error getting user records:', error);
      throw error;
    }
  }

  /**
   * Get records for specific month
   */
  async getRecordsByMonth(userId: string, month: string): Promise<SoulRecord[]> {
    try {
      return await firestoreService.getSoulRecordsByMonth(userId, month);
    } catch (error) {
      console.error('Error getting records by month:', error);
      throw error;
    }
  }

  /**
   * Create a new soul record
   */
  async createRecord(userId: string, formData: SoulRecordFormData): Promise<SoulRecord> {
    console.log('🔧 soulRecordService: createRecord called');
    console.log('🔧 soulRecordService: Input formData:', {
      dateWon: formData.dateWon,
      firstName: formData.firstName,
      surname: formData.surname,
      hasProfilePicture: !!formData.profilePicture,
      profilePictureLength: formData.profilePicture?.length || 0,
      profilePicturePreview: formData.profilePicture?.substring(0, 50)
    });

    const recordId = this.generateRecordId();

    // Upload profile picture to Firebase Storage if it's base64
    let profilePictureUrl = formData.profilePicture;
    if (formData.profilePicture && firebaseStorageService.isBase64Image(formData.profilePicture)) {
      console.log('📤 Uploading soul record picture to Firebase Storage...');
      profilePictureUrl = await firebaseStorageService.uploadSoulRecordPicture(userId, recordId, formData.profilePicture);
      console.log('✅ Soul record picture uploaded, URL:', profilePictureUrl);
    }

    const dateWon = new Date(formData.dateWon);
    const month = `${dateWon.getFullYear()}-${String(dateWon.getMonth() + 1).padStart(2, '0')}`;
    const { year, monthName } = parseMonth(month);

    const record: SoulRecord = {
      id: recordId,
      userId,
      dateWon: formData.dateWon,
      profilePicture: profilePictureUrl,
      firstName: formData.firstName,
      surname: formData.surname,
      contactNumber: formData.contactNumber,
      residence: formData.residence,
      roomNumber: formData.roomNumber,
      homeAddress: formData.homeAddress,
      month,
      year,
      monthName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    console.log('💾 soulRecordService: Created record object:', {
      id: record.id,
      hasProfilePicture: !!record.profilePicture,
      profilePictureIsUrl: firebaseStorageService.isFirebaseStorageUrl(record.profilePicture || '')
    });

    try {
      console.log('💾 soulRecordService: Calling firestoreService.createSoulRecord');
      await firestoreService.createSoulRecord(record);
      console.log('✅ soulRecordService: Record saved to Firestore');
      return record;
    } catch (error) {
      console.error('❌ soulRecordService: Error saving record to Firestore:', error);
      throw error;
    }
  }

  /**
   * Update an existing soul record
   */
  async updateRecord(recordId: string, formData: SoulRecordFormData): Promise<SoulRecord | null> {
    console.log('🔧 soulRecordService: updateRecord called');
    console.log('🔧 soulRecordService: recordId:', recordId);
    console.log('🔧 soulRecordService: Input formData:', {
      dateWon: formData.dateWon,
      firstName: formData.firstName,
      surname: formData.surname,
      hasProfilePicture: !!formData.profilePicture,
      profilePictureLength: formData.profilePicture?.length || 0
    });

    try {
      // Get existing record
      const existingRecord = await firestoreService.getSoulRecord(recordId);

      if (!existingRecord) {
        console.log('❌ soulRecordService: Record not found');
        return null;
      }

      console.log('📄 soulRecordService: Existing record:', {
        id: existingRecord.id,
        hasProfilePicture: !!existingRecord.profilePicture
      });

      // Upload profile picture to Firebase Storage if it's base64
      let profilePictureUrl = formData.profilePicture;
      if (formData.profilePicture && firebaseStorageService.isBase64Image(formData.profilePicture)) {
        console.log('📤 Uploading soul record picture to Firebase Storage...');
        profilePictureUrl = await firebaseStorageService.uploadSoulRecordPicture(existingRecord.userId, recordId, formData.profilePicture);
        console.log('✅ Soul record picture uploaded, URL:', profilePictureUrl);
      }

      const dateWon = new Date(formData.dateWon);
      const month = `${dateWon.getFullYear()}-${String(dateWon.getMonth() + 1).padStart(2, '0')}`;
      const { year, monthName } = parseMonth(month);

      const updatedRecord: SoulRecord = {
        ...existingRecord,
        dateWon: formData.dateWon,
        profilePicture: profilePictureUrl,
        firstName: formData.firstName,
        surname: formData.surname,
        contactNumber: formData.contactNumber,
        residence: formData.residence,
        roomNumber: formData.roomNumber,
        homeAddress: formData.homeAddress,
        month,
        year,
        monthName,
        updatedAt: new Date().toISOString()
      };

      console.log('💾 soulRecordService: Updated record object:', {
        id: updatedRecord.id,
        hasProfilePicture: !!updatedRecord.profilePicture,
        profilePictureIsUrl: firebaseStorageService.isFirebaseStorageUrl(updatedRecord.profilePicture || '')
      });

      await firestoreService.updateSoulRecord(recordId, updatedRecord);
      console.log('✅ soulRecordService: Record updated in Firestore');

      return updatedRecord;
    } catch (error) {
      console.error('❌ soulRecordService: Error updating record:', error);
      throw error;
    }
  }

  /**
   * Delete a record
   */
  async deleteRecord(recordId: string): Promise<void> {
    console.log('🗑️ soulRecordService: deleteRecord called with ID:', recordId);

    try {
      // Get record before deletion for logging
      const recordToDelete = await firestoreService.getSoulRecord(recordId);

      if (recordToDelete) {
        console.log('🗑️ soulRecordService: Found record to delete:', {
          id: recordToDelete.id,
          firstName: recordToDelete.firstName,
          surname: recordToDelete.surname,
          userId: recordToDelete.userId
        });
      } else {
        console.warn('⚠️ soulRecordService: Record not found with ID:', recordId);
      }

      await firestoreService.deleteSoulRecord(recordId);
      console.log('✅ soulRecordService: Delete operation completed');
    } catch (error) {
      console.error('❌ soulRecordService: Error deleting record:', error);
      throw error;
    }
  }

  /**
   * Get total souls for a user (count of all records)
   */
  async getTotalSouls(userId: string): Promise<number> {
    try {
      const records = await this.getUserRecords(userId);
      return records.length;
    } catch (error) {
      console.error('Error getting total souls:', error);
      return 0;
    }
  }

  /**
   * Get souls count for a specific month
   */
  async getMonthSouls(userId: string, month: string): Promise<number> {
    try {
      const records = await this.getRecordsByMonth(userId, month);
      return records.length;
    } catch (error) {
      console.error('Error getting month souls:', error);
      return 0;
    }
  }

  /**
   * Get records sorted by month (newest first)
   */
  async getSortedRecords(userId: string): Promise<SoulRecord[]> {
    try {
      const records = await this.getUserRecords(userId);
      return records.sort((a, b) => b.month.localeCompare(a.month));
    } catch (error) {
      console.error('Error getting sorted records:', error);
      return [];
    }
  }
}

// Export singleton instance
export const soulRecordService = new SoulRecordService();


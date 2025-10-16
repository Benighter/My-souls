import { storage } from '../config/firebase';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

/**
 * Firebase Storage Service for uploading and managing files
 */
class FirebaseStorageService {
  /**
   * Convert base64 string to Blob
   */
  private base64ToBlob(base64: string): Blob {
    // Remove data URL prefix if present (e.g., "data:image/png;base64,")
    const base64Data = base64.includes(',') ? base64.split(',')[1] : base64;
    
    // Decode base64 to binary
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    const byteArray = new Uint8Array(byteNumbers);
    
    // Determine MIME type from base64 prefix
    let mimeType = 'image/jpeg'; // default
    if (base64.includes('data:image/png')) {
      mimeType = 'image/png';
    } else if (base64.includes('data:image/webp')) {
      mimeType = 'image/webp';
    }
    
    return new Blob([byteArray], { type: mimeType });
  }

  /**
   * Upload profile picture to Firebase Storage
   * @param userId - User ID for organizing files
   * @param base64Image - Base64 encoded image string
   * @returns Download URL of the uploaded image
   */
  async uploadProfilePicture(userId: string, base64Image: string): Promise<string> {
    try {
      // Convert base64 to Blob
      const blob = this.base64ToBlob(base64Image);
      
      // Create a reference to the file location
      const timestamp = Date.now();
      const fileName = `profile_${timestamp}.jpg`;
      const storageRef = ref(storage, `profile-pictures/${userId}/${fileName}`);
      
      // Upload the file
      console.log('📤 Uploading profile picture to Firebase Storage...');
      const snapshot = await uploadBytes(storageRef, blob);
      console.log('✅ Profile picture uploaded successfully');
      
      // Get the download URL
      const downloadURL = await getDownloadURL(snapshot.ref);
      console.log('🔗 Download URL:', downloadURL);
      
      return downloadURL;
    } catch (error) {
      console.error('❌ Error uploading profile picture:', error);
      throw new Error('Failed to upload profile picture');
    }
  }

  /**
   * Upload soul record picture to Firebase Storage
   * @param userId - User ID for organizing files
   * @param recordId - Soul record ID
   * @param base64Image - Base64 encoded image string
   * @returns Download URL of the uploaded image
   */
  async uploadSoulRecordPicture(userId: string, recordId: string, base64Image: string): Promise<string> {
    try {
      // Convert base64 to Blob
      const blob = this.base64ToBlob(base64Image);
      
      // Create a reference to the file location
      const timestamp = Date.now();
      const fileName = `soul_${recordId}_${timestamp}.jpg`;
      const storageRef = ref(storage, `soul-records/${userId}/${fileName}`);
      
      // Upload the file
      console.log('📤 Uploading soul record picture to Firebase Storage...');
      const snapshot = await uploadBytes(storageRef, blob);
      console.log('✅ Soul record picture uploaded successfully');
      
      // Get the download URL
      const downloadURL = await getDownloadURL(snapshot.ref);
      console.log('🔗 Download URL:', downloadURL);
      
      return downloadURL;
    } catch (error) {
      console.error('❌ Error uploading soul record picture:', error);
      throw new Error('Failed to upload soul record picture');
    }
  }

  /**
   * Delete a file from Firebase Storage
   * @param fileUrl - Full download URL of the file to delete
   */
  async deleteFile(fileUrl: string): Promise<void> {
    try {
      // Extract the file path from the URL
      // Firebase Storage URLs have the format:
      // https://firebasestorage.googleapis.com/v0/b/{bucket}/o/{path}?alt=media&token={token}
      
      if (!fileUrl.includes('firebasestorage.googleapis.com')) {
        console.log('⚠️ Not a Firebase Storage URL, skipping deletion');
        return;
      }

      // Create a reference from the URL
      const fileRef = ref(storage, fileUrl);
      
      // Delete the file
      console.log('🗑️ Deleting file from Firebase Storage...');
      await deleteObject(fileRef);
      console.log('✅ File deleted successfully');
    } catch (error: any) {
      // If file doesn't exist, that's okay
      if (error.code === 'storage/object-not-found') {
        console.log('⚠️ File not found, already deleted');
        return;
      }
      console.error('❌ Error deleting file:', error);
      throw new Error('Failed to delete file');
    }
  }

  /**
   * Check if a string is a base64 image (vs a URL)
   */
  isBase64Image(str: string): boolean {
    return str.startsWith('data:image/');
  }

  /**
   * Check if a string is a Firebase Storage URL
   */
  isFirebaseStorageUrl(str: string): boolean {
    return str.includes('firebasestorage.googleapis.com');
  }
}

export const firebaseStorageService = new FirebaseStorageService();
export default firebaseStorageService;


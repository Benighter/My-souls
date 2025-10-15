/**
 * Simple hash function for password storage
 * Note: This is a basic implementation. In production, use a proper library like bcrypt
 * For now, we'll use a simple hash for demonstration purposes
 */
export const hashPassword = async (password: string): Promise<string> => {
  // Simple hash using Web Crypto API
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
};

/**
 * Verify password against hash
 */
export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  const passwordHash = await hashPassword(password);
  return passwordHash === hash;
};


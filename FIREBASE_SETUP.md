# 🔥 Firebase Setup Guide

## Prerequisites

- Firebase project created at https://console.firebase.google.com/
- Firebase config added to `src/config/firebase.ts` ✅ (Already done)

---

## 🚀 Quick Setup Steps

### 1. Enable Firebase Authentication

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **soul-tracker-efa01**
3. Click **Authentication** in the left sidebar
4. Click **Get Started**
5. Click **Sign-in method** tab
6. Enable **Email/Password** provider:
   - Click on "Email/Password"
   - Toggle "Enable" to ON
   - Click "Save"

### 2. Create Firestore Database

1. In Firebase Console, click **Firestore Database** in the left sidebar
2. Click **Create database**
3. Select **Start in test mode** (we'll add security rules later)
4. Choose a location (e.g., `us-central1`)
5. Click **Enable**

### 3. Add Security Rules

1. In Firestore Database, click the **Rules** tab
2. Replace the default rules with the content from `firestore.rules` file
3. Click **Publish**

**Or copy these rules:**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    match /users/{userId} {
      allow read: if isOwner(userId);
      allow create: if isOwner(userId);
      allow update: if isOwner(userId);
      allow delete: if false;
    }
    
    match /soulRecords/{recordId} {
      allow read: if isAuthenticated() && resource.data.userId == request.auth.uid;
      allow create: if isAuthenticated() && request.resource.data.userId == request.auth.uid;
      allow update: if isAuthenticated() && resource.data.userId == request.auth.uid;
      allow delete: if isAuthenticated() && resource.data.userId == request.auth.uid;
    }
    
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### 4. Create Firestore Indexes (Optional but Recommended)

1. In Firestore Database, click the **Indexes** tab
2. Click **Create Index**
3. Add these composite indexes:

**Index 1: Soul Records by User and Month**
- Collection ID: `soulRecords`
- Fields:
  - `userId` (Ascending)
  - `month` (Descending)
- Query scope: Collection

**Index 2: Soul Records by User and Date**
- Collection ID: `soulRecords`
- Fields:
  - `userId` (Ascending)
  - `dateWon` (Descending)
- Query scope: Collection

### 5. Enable Firebase Analytics (Optional)

Already enabled in `src/config/firebase.ts`! No additional setup needed.

---

## 🔐 Security Best Practices

### 1. Firestore Security Rules
✅ Implemented in `firestore.rules`

**What the rules do:**
- Users can only read/write their own profile
- Users can only access their own soul records
- All other access is denied
- User profiles cannot be deleted

### 2. Authentication Security

**Recommended settings in Firebase Console:**

1. **Email Enumeration Protection** (Recommended)
   - Go to Authentication → Settings
   - Enable "Email enumeration protection"
   - Prevents attackers from discovering valid emails

2. **Password Policy** (Optional)
   - Go to Authentication → Settings → Password policy
   - Set minimum password length (default: 6)
   - Require uppercase, lowercase, numbers, special characters

3. **Authorized Domains**
   - Go to Authentication → Settings → Authorized domains
   - Add your production domain
   - Remove unauthorized domains

### 3. App Check (Optional - Advanced)

Protects your Firebase resources from abuse:

1. Go to App Check in Firebase Console
2. Register your app
3. Enable reCAPTCHA v3 for web
4. Update your code to use App Check

---

## 📊 Monitoring & Analytics

### 1. View Authentication Users

1. Go to **Authentication** → **Users** tab
2. See all registered users
3. Manually add/remove users if needed
4. Reset passwords
5. Disable/enable accounts

### 2. View Firestore Data

1. Go to **Firestore Database** → **Data** tab
2. Browse collections:
   - `users` - User profiles
   - `soulRecords` - Soul tracking records
3. Manually add/edit/delete documents if needed

### 3. Monitor Usage

1. Go to **Usage and billing** in Firebase Console
2. Monitor:
   - Authentication sign-ins
   - Firestore reads/writes
   - Storage usage
   - Bandwidth

### 4. View Analytics (if enabled)

1. Go to **Analytics** → **Dashboard**
2. See user engagement metrics
3. Track custom events (can be added in code)

---

## 🧪 Testing Your Setup

### Test 1: Authentication
```
1. Open your app: http://localhost:5173
2. Register a new user
3. Check Firebase Console → Authentication → Users
4. Verify user appears in the list
```

### Test 2: Firestore - User Profile
```
1. After registration, check Firestore Database → Data
2. Navigate to 'users' collection
3. Find document with your user ID
4. Verify profile data is saved
```

### Test 3: Firestore - Soul Records
```
1. Login to your app
2. Add a soul record
3. Check Firestore Database → Data
4. Navigate to 'soulRecords' collection
5. Verify record is saved with correct userId
```

### Test 4: Security Rules
```
1. Open browser DevTools → Console
2. Try to access another user's data (should fail)
3. Try to delete your user profile (should fail)
4. Try to read your own data (should succeed)
```

---

## 🚨 Troubleshooting

### Issue: "Permission denied" errors

**Cause:** Security rules not configured or incorrect

**Solution:**
1. Check Firestore Database → Rules
2. Verify rules match the ones in `firestore.rules`
3. Click "Publish" to apply changes
4. Wait 1-2 minutes for rules to propagate

### Issue: "Firebase: Error (auth/operation-not-allowed)"

**Cause:** Email/Password authentication not enabled

**Solution:**
1. Go to Authentication → Sign-in method
2. Enable Email/Password provider
3. Click "Save"

### Issue: Data not saving to Firestore

**Cause:** Firestore database not created

**Solution:**
1. Go to Firestore Database
2. Click "Create database"
3. Follow setup steps above

### Issue: "Firebase: Error (auth/network-request-failed)"

**Cause:** Network connectivity or Firebase config issue

**Solution:**
1. Check internet connection
2. Verify Firebase config in `src/config/firebase.ts`
3. Check Firebase Console for service status

---

## 📈 Scaling Considerations

### Current Limits (Free Tier - Spark Plan)

**Authentication:**
- Unlimited users
- 10,000 verifications/month (email verification, password reset)

**Firestore:**
- 1 GB storage
- 50,000 reads/day
- 20,000 writes/day
- 20,000 deletes/day

**Hosting:**
- 10 GB storage
- 360 MB/day bandwidth

### When to Upgrade (Blaze Plan - Pay as you go)

Upgrade when you exceed free tier limits:
- More than 50,000 reads/day
- More than 20,000 writes/day
- More than 1 GB Firestore storage
- Need Firebase Cloud Functions
- Need more bandwidth

**Pricing:** https://firebase.google.com/pricing

---

## 🔄 Backup & Export

### Export Firestore Data

**Using Firebase Console:**
1. Go to Firestore Database
2. Click on a collection
3. Click "Export" (requires Blaze plan)

**Using Firebase CLI:**
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Export data
firebase firestore:export gs://your-bucket-name/backups
```

### Backup Authentication Users

**Using Firebase Console:**
1. Go to Authentication → Users
2. Click "Export users" (requires Blaze plan)

---

## 📚 Additional Resources

- **Firebase Documentation:** https://firebase.google.com/docs
- **Firestore Security Rules:** https://firebase.google.com/docs/firestore/security/get-started
- **Firebase Authentication:** https://firebase.google.com/docs/auth
- **Firebase Console:** https://console.firebase.google.com/
- **Firebase Status:** https://status.firebase.google.com/

---

## ✅ Setup Checklist

- [ ] Firebase project created
- [ ] Firebase config added to `src/config/firebase.ts`
- [ ] Email/Password authentication enabled
- [ ] Firestore database created
- [ ] Security rules published
- [ ] Tested user registration
- [ ] Tested user login
- [ ] Tested soul record creation
- [ ] Tested soul record retrieval
- [ ] Verified data in Firebase Console

---

**Your Firebase setup is complete! 🎉**

The Soul Tracker app is now fully integrated with Firebase and ready for production use.


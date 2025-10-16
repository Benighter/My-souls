# 🔥 Firebase Storage CORS Fix

## Problem

When trying to upload profile pictures from localhost, you're getting this error:

```
Access to XMLHttpRequest at 'https://firebasestorage.googleapis.com/v0/b/soul-tracker-efa01.firebasestorage.app/o?name=profile-pictures%2F...' 
from origin 'http://localhost:5173' has been blocked by CORS policy: 
Response to preflight request doesn't pass access control check: It does not have HTTP ok status.
```

### What is CORS?

**CORS (Cross-Origin Resource Sharing)** is a security feature that prevents websites from making requests to different domains unless explicitly allowed.

- Your app runs on: `http://localhost:5173`
- Firebase Storage is at: `https://firebasestorage.googleapis.com`
- These are **different origins**, so CORS rules apply

---

## Solution

Configure Firebase Storage to allow requests from your development server.

---

## Option 1: Using Google Cloud Console (Easiest - No CLI Required)

### Step 1: Install Google Cloud SDK

**Windows:**
1. Download the installer: https://cloud.google.com/sdk/docs/install
2. Run the installer
3. Follow the installation wizard
4. Restart your terminal/PowerShell

**Verify Installation:**
```powershell
gcloud --version
```

### Step 2: Authenticate with Google Cloud

```powershell
gcloud auth login
```

This will open a browser window. Sign in with the Google account that owns your Firebase project.

### Step 3: Set Your Project

```powershell
gcloud config set project soul-tracker-efa01
```

### Step 4: Apply CORS Configuration

The `cors.json` file has already been created in your project root. Now apply it:

```powershell
gsutil cors set cors.json gs://soul-tracker-efa01.firebasestorage.app
```

### Step 5: Verify CORS Configuration

```powershell
gsutil cors get gs://soul-tracker-efa01.firebasestorage.app
```

You should see the CORS configuration you just applied.

### Step 6: Test

1. Refresh your app at `http://localhost:5173`
2. Go to Settings
3. Try uploading a profile picture
4. **Expected:** Upload should work without CORS errors!

---

## Option 2: Using Firebase Console (Alternative)

Unfortunately, Firebase Console doesn't have a UI for CORS configuration. You **must** use the `gsutil` command-line tool (Option 1).

---

## Option 3: Quick Fix for Development (Temporary)

If you can't install Google Cloud SDK right now, you can use a **CORS proxy** for development only:

### Install CORS Anywhere (Local Proxy)

```powershell
npm install -g cors-anywhere
```

### Run CORS Proxy

```powershell
cors-anywhere
```

This starts a proxy server at `http://localhost:8080`.

### Update Firebase Storage Service (Temporary)

**File:** `src/services/firebaseStorageService.ts`

Add this at the top:

```typescript
// TEMPORARY: CORS proxy for development
const CORS_PROXY = 'http://localhost:8080/';
```

**⚠️ WARNING:** This is only for development! Remove before deploying to production.

---

## Understanding the CORS Configuration

### cors.json Explained

```json
[
  {
    "origin": ["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"],
    "method": ["GET", "POST", "PUT", "DELETE", "HEAD"],
    "maxAgeSeconds": 3600,
    "responseHeader": ["Content-Type", "Authorization", "Content-Length", "User-Agent", "X-Requested-With"]
  }
]
```

**Fields:**
- `origin`: Allowed origins (your dev server URLs)
- `method`: Allowed HTTP methods
- `maxAgeSeconds`: How long browsers can cache CORS preflight responses (1 hour)
- `responseHeader`: Headers that can be exposed to the client

### Adding Production Domain

When you deploy your app, add your production domain to `cors.json`:

```json
[
  {
    "origin": [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
      "https://yourdomain.com",
      "https://www.yourdomain.com"
    ],
    "method": ["GET", "POST", "PUT", "DELETE", "HEAD"],
    "maxAgeSeconds": 3600,
    "responseHeader": ["Content-Type", "Authorization", "Content-Length", "User-Agent", "X-Requested-With"]
  }
]
```

Then re-apply:

```powershell
gsutil cors set cors.json gs://soul-tracker-efa01.firebasestorage.app
```

---

## Troubleshooting

### Error: "gsutil: command not found"

**Solution:** Install Google Cloud SDK (see Step 1 above)

### Error: "AccessDeniedException: 403"

**Solution:** Make sure you're authenticated with the correct Google account:

```powershell
gcloud auth login
gcloud config set project soul-tracker-efa01
```

### Error: "BucketNotFoundException"

**Solution:** Check your bucket name. It should be:

```
gs://soul-tracker-efa01.firebasestorage.app
```

### CORS Still Not Working After Configuration

**Solutions:**
1. **Clear browser cache** (Ctrl + Shift + Delete)
2. **Hard refresh** (Ctrl + Shift + R)
3. **Wait a few minutes** - CORS changes can take time to propagate
4. **Check browser console** - Make sure there are no other errors

### Different Port Number

If your dev server runs on a different port (e.g., 5174), add it to `cors.json`:

```json
"origin": ["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"]
```

Then re-apply the configuration.

---

## Security Considerations

### Development vs Production

**Development:**
- Allow `localhost` origins
- More permissive for testing

**Production:**
- Only allow your actual domain(s)
- Remove `localhost` origins
- Use HTTPS only

### Example Production CORS Config

```json
[
  {
    "origin": ["https://yourdomain.com", "https://www.yourdomain.com"],
    "method": ["GET", "POST", "PUT", "DELETE"],
    "maxAgeSeconds": 3600,
    "responseHeader": ["Content-Type", "Authorization"]
  }
]
```

### Wildcard Origins (Not Recommended)

You can use `"origin": ["*"]` to allow all origins, but this is **not recommended** for security reasons.

---

## Alternative: Firebase Storage Security Rules

CORS is different from Firebase Storage Security Rules. You also need proper security rules:

**File:** `storage.rules` (in Firebase Console)

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Profile pictures - users can only upload their own
    match /profile-pictures/{userId}/{fileName} {
      allow read: if true; // Anyone can view profile pictures
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Soul records - users can only upload their own
    match /soul-records/{userId}/{fileName} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

**To update Security Rules:**
1. Go to Firebase Console
2. Navigate to Storage
3. Click "Rules" tab
4. Paste the rules above
5. Click "Publish"

---

## Quick Reference

### Install Google Cloud SDK
```powershell
# Download from: https://cloud.google.com/sdk/docs/install
```

### Authenticate
```powershell
gcloud auth login
gcloud config set project soul-tracker-efa01
```

### Apply CORS
```powershell
gsutil cors set cors.json gs://soul-tracker-efa01.firebasestorage.app
```

### Verify CORS
```powershell
gsutil cors get gs://soul-tracker-efa01.firebasestorage.app
```

### Test
1. Refresh app
2. Upload profile picture
3. Check console for errors

---

## Summary

### Problem
❌ CORS policy blocking uploads from localhost

### Solution
✅ Configure CORS on Firebase Storage bucket

### Steps
1. Install Google Cloud SDK
2. Authenticate with `gcloud auth login`
3. Apply CORS with `gsutil cors set cors.json gs://...`
4. Test upload

### Result
🎉 Profile pictures upload successfully from localhost!

---

**Status:** ⏳ **PENDING** - Waiting for you to apply CORS configuration

**Next Steps:**
1. Install Google Cloud SDK
2. Run the commands above
3. Test profile picture upload

---

## Need Help?

If you encounter any issues:
1. Check the Troubleshooting section above
2. Verify your Firebase project ID is correct
3. Make sure you're authenticated with the right Google account
4. Check browser console for detailed error messages

---

**Created:** October 15, 2025  
**Project:** My Soul (Soul Tracker)  
**Bucket:** soul-tracker-efa01.firebasestorage.app


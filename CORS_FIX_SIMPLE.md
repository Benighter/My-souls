# 🔥 Simple CORS Fix - No Installation Required

## The Problem
Firebase Storage is blocking uploads from localhost due to CORS policy.

## ✅ Easiest Solution - Use Google Cloud Console (Web Browser)

You don't need to install anything! Just use your web browser:

### Step 1: Open Google Cloud Console

1. Go to: https://console.cloud.google.com/storage/browser?project=soul-tracker-efa01
2. Sign in with your Google account (the one that owns the Firebase project)

### Step 2: Activate Cloud Shell

1. Click the **Cloud Shell** icon in the top-right corner (looks like `>_`)
2. Wait for the shell to load (it's a terminal in your browser)

### Step 3: Create CORS Configuration

In the Cloud Shell terminal, run these commands:

```bash
# Create cors.json file
cat > cors.json << 'EOF'
[
  {
    "origin": ["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"],
    "method": ["GET", "POST", "PUT", "DELETE", "HEAD"],
    "maxAgeSeconds": 3600,
    "responseHeader": ["Content-Type", "Authorization", "Content-Length", "User-Agent", "X-Requested-With"]
  }
]
EOF
```

Press **Enter** after pasting.

### Step 4: Apply CORS Configuration

```bash
gsutil cors set cors.json gs://soul-tracker-efa01.firebasestorage.app
```

Press **Enter**.

### Step 5: Verify CORS Configuration

```bash
gsutil cors get gs://soul-tracker-efa01.firebasestorage.app
```

You should see the CORS configuration you just applied.

### Step 6: Test

1. Go back to your app at `http://localhost:5173`
2. Refresh the page (Ctrl + R)
3. Go to Settings
4. Try uploading a profile picture
5. **Expected:** Upload works! 🎉

---

## Alternative: Install Google Cloud SDK (One-Time Setup)

If you prefer to do this from your local machine:

### Step 1: Download and Install

1. Go to: https://cloud.google.com/sdk/docs/install
2. Download the Windows installer
3. Run the installer
4. Follow the installation wizard
5. **Important:** Check "Run 'gcloud init'" at the end
6. Restart PowerShell

### Step 2: Authenticate

```powershell
gcloud auth login
```

This will open a browser window. Sign in with your Google account.

### Step 3: Set Project

```powershell
gcloud config set project soul-tracker-efa01
```

### Step 4: Apply CORS

```powershell
gsutil cors set cors.json gs://soul-tracker-efa01.firebasestorage.app
```

### Step 5: Verify

```powershell
gsutil cors get gs://soul-tracker-efa01.firebasestorage.app
```

---

## Quick Copy-Paste Commands

### For Cloud Shell (Browser):

```bash
# Create CORS config
cat > cors.json << 'EOF'
[
  {
    "origin": ["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"],
    "method": ["GET", "POST", "PUT", "DELETE", "HEAD"],
    "maxAgeSeconds": 3600,
    "responseHeader": ["Content-Type", "Authorization", "Content-Length", "User-Agent", "X-Requested-With"]
  }
]
EOF

# Apply CORS
gsutil cors set cors.json gs://soul-tracker-efa01.firebasestorage.app

# Verify CORS
gsutil cors get gs://soul-tracker-efa01.firebasestorage.app
```

---

## Troubleshooting

### "Permission denied" error

**Solution:** Make sure you're signed in with the Google account that owns the Firebase project.

### CORS still not working after applying

**Solutions:**
1. **Clear browser cache:** Ctrl + Shift + Delete
2. **Hard refresh:** Ctrl + Shift + R
3. **Wait 2-3 minutes** for changes to propagate
4. **Close and reopen browser**

### "Bucket not found" error

**Solution:** Make sure the bucket name is correct:
```
gs://soul-tracker-efa01.firebasestorage.app
```

---

## What This Does

The CORS configuration tells Firebase Storage:
- ✅ Allow requests from `http://localhost:5173` (your dev server)
- ✅ Allow GET, POST, PUT, DELETE, HEAD methods
- ✅ Allow necessary headers
- ✅ Cache CORS preflight responses for 1 hour

---

## Summary

**Recommended Method:** Use Cloud Shell (no installation required)

1. Open: https://console.cloud.google.com/storage/browser?project=soul-tracker-efa01
2. Click Cloud Shell icon (>_)
3. Copy-paste the commands above
4. Test your app

**Time:** 2-3 minutes  
**Difficulty:** 🟢 Very Easy

---

## Need Help?

If you get stuck:
1. Make sure you're signed in with the correct Google account
2. Check that Cloud Shell is active (you should see a terminal)
3. Copy-paste the commands exactly as shown
4. Wait a few minutes after applying CORS before testing

---

**Status:** ⏳ Waiting for you to apply CORS  
**Next Step:** Open Cloud Shell and run the commands above


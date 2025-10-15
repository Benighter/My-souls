# Quick Start Guide - Soul Tracker

## 🚀 Running the Application

### Step 1: Start the Development Server

Open your terminal in the project directory and run:

```bash
npm run dev
```

You should see output similar to:
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 2: Open in Browser

Click on the local URL (usually `http://localhost:5173/`) or open it manually in your browser.

### Step 3: Create an Account

1. You'll be redirected to the login page
2. Click "Sign up" at the bottom
3. Fill in:
   - Name: Your name
   - Email: Any valid email format (e.g., `test@example.com`)
   - Password: At least 6 characters
   - Confirm Password: Same as password
4. Click "Sign Up"

### Step 4: Start Tracking Souls

1. You'll be automatically logged in and redirected to the dashboard
2. Click "+ Add New Record"
3. Select a month (defaults to current month)
4. Enter the number of souls won
5. Click "Save"

### Step 5: View Your Progress

- See your total souls won at the top
- View all monthly records below
- Delete records if needed

## 📱 Testing on Mobile

### Option 1: Using Browser DevTools
1. Open Chrome DevTools (F12)
2. Click the device toolbar icon (Ctrl+Shift+M)
3. Select a mobile device from the dropdown

### Option 2: On Your Phone
1. Find your computer's IP address:
   - Windows: `ipconfig` in terminal
   - Mac/Linux: `ifconfig` in terminal
2. Start the dev server with: `npm run dev -- --host`
3. On your phone, navigate to: `http://YOUR_IP:5173`

## 🔑 Test Accounts

Since data is stored locally, you can create multiple test accounts:

**Example Test Account:**
- Email: `john@example.com`
- Password: `password123`
- Name: `John Doe`

## 🛠️ Troubleshooting

### Port Already in Use
If port 5173 is already in use, Vite will automatically try the next available port (5174, 5175, etc.)

### Changes Not Reflecting
- Vite has hot module replacement (HMR), so changes should appear automatically
- If not, try refreshing the browser (Ctrl+R or Cmd+R)

### Build Errors
If you see TypeScript errors:
```bash
npm run build
```
This will show any compilation errors that need to be fixed.

### Clear Data
To reset all data (users and records):
1. Open browser DevTools (F12)
2. Go to Application/Storage tab
3. Click "Local Storage"
4. Right-click and select "Clear"
5. Refresh the page

## 📊 Sample Data Flow

1. **Register**: `test@example.com` → Creates user in localStorage
2. **Login**: Authenticates and sets current user
3. **Add Record**: January 2024, 10 souls → Saves to localStorage
4. **Add Record**: February 2024, 15 souls → Saves to localStorage
5. **Dashboard**: Shows total of 25 souls across 2 months

## 🎨 Features to Try

- ✅ Create multiple accounts (logout and register again)
- ✅ Add records for different months
- ✅ Delete records
- ✅ Logout and login again (data persists)
- ✅ Resize browser to see responsive design
- ✅ Try on mobile device

## 🔄 Next Steps

After testing the basic functionality, you can:
1. Customize the styling in `src/styles/`
2. Add more features to the dashboard
3. Implement data export functionality
4. Prepare for Firebase migration

## 💡 Tips

- Data is stored in browser localStorage, so it's specific to each browser
- Use Chrome DevTools → Application → Local Storage to inspect stored data
- The app is mobile-first, so it looks best on smaller screens
- All passwords are hashed before storage (SHA-256)

---

Enjoy tracking souls! 🎯


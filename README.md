# My Soul

A beautiful mobile-first web application for tracking your spiritual journey and souls won per month, built with React, TypeScript, and SCSS.

## Features

- 🔐 **User Authentication**: Secure login and registration system
- 📊 **Soul Tracking**: Track and record souls won on a monthly basis
- 👤 **User-Specific Data**: Each user sees only their own records
- 💾 **Local Storage**: Data persists in browser localStorage (ready for Firebase migration)
- 📱 **Mobile-First Design**: Responsive design optimized for mobile devices
- 🎨 **Clean UI**: Simple and visually appealing interface

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **SCSS** - Styling with variables and mixins
- **localStorage** - Data persistence (designed for easy Firebase migration)

## Project Structure

```
my-soul/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button/
│   │   ├── Card/
│   │   └── Input/
│   ├── pages/              # Page components
│   │   ├── Login/
│   │   ├── Register/
│   │   └── Dashboard/
│   ├── context/            # React Context (Auth)
│   ├── services/           # Business logic services
│   │   ├── authService.ts
│   │   ├── storageService.ts
│   │   └── soulRecordService.ts
│   ├── routes/             # Routing configuration
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Utility functions
│   ├── styles/             # Global styles and variables
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "My Soul"
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

### 1. Register a New Account
- Navigate to the registration page
- Enter your name, email, and password
- Click "Sign Up"

### 2. Login
- Enter your email and password
- Click "Sign In"

### 3. Track Souls
- On the dashboard, click "+ Add New Record"
- Select the month
- Enter the number of souls won
- Click "Save"

### 4. View Records
- All your monthly records are displayed on the dashboard
- See total souls won across all months
- Delete records if needed

## Data Storage

Currently, the application uses browser localStorage for data persistence. The data structure is designed to make migration to Firebase straightforward:

- **Users**: Stored with hashed passwords
- **Soul Records**: Linked to user IDs with month/year tracking
- **Current User**: Session management

### localStorage Keys:
- `soul_tracker_users` - All registered users
- `soul_tracker_current_user` - Currently logged-in user
- `soul_tracker_soul_records` - All soul records

## Future Enhancements

- [ ] Firebase integration for cloud storage
- [ ] Data visualization (charts/graphs)
- [ ] Export data functionality
- [ ] Monthly goals and reminders
- [ ] Team/group tracking features
- [ ] Dark mode
- [ ] Progressive Web App (PWA) support

## Security Notes

⚠️ **Important**: The current password hashing implementation uses SHA-256, which is suitable for demonstration but not recommended for production. When migrating to Firebase, use Firebase Authentication for proper security.

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

This is a personal project, but suggestions and feedback are welcome!

## License

ISC

---

Built with ❤️ for tracking your spiritual journey


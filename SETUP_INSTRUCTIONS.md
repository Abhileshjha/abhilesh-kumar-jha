# Portfolio Website Setup Instructions

## Prerequisites Installed ✅
- Node.js dependencies installed
- Backend email service configured

## Email Configuration Required ⚠️

To enable the contact form email functionality, you need to configure Gmail App Password:

### Steps to Configure Gmail:

1. **Enable 2-Factor Authentication** in your Google Account
   - Go to: https://myaccount.google.com/security

2. **Generate App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Name it "Portfolio Contact Form"
   - Copy the 16-character password

3. **Update Backend Configuration**
   - Open `backend/.env`
   - Replace `your-app-password-here` with the App Password you generated
   - The email is already set to: `abhileshjha103@gmail.com`

## Running the Website

### Option 1: Run Both Servers Separately

**Terminal 1 - Backend Server:**
```powershell
cd backend
npm start
```
Backend will run on: http://localhost:3001

**Terminal 2 - Frontend Development Server:**
```powershell
npm run dev
```
Frontend will run on: http://localhost:5173

### Option 2: Quick Start (Windows)
You can run both servers in the background from VS Code terminal.

## Features

✅ **Profile Photo**: Fixed - Now loads correctly with placeholder image  
✅ **Contact Form**: Sends emails to abhileshjha103@gmail.com  
✅ **Responsive Design**: Works on all devices  
✅ **Modern Tech Stack**: React, TypeScript, Vite, Express, Nodemailer  

## Project Structure

```
e:\websites\2\
├── assets/           # Images and assets
├── components/       # React components
├── pages/           # Page components
├── backend/         # Express server for email
│   ├── server.js    # Backend server
│   ├── .env         # Environment variables (configure this!)
│   └── package.json # Backend dependencies
├── App.tsx          # Main app component
├── index.tsx        # Entry point
└── package.json     # Frontend dependencies
```

## Troubleshooting

### Contact Form Not Sending Emails?
- Make sure the backend server is running on port 3001
- Verify you've configured the Gmail App Password in `backend/.env`
- Check the browser console for error messages

### Profile Photo Not Loading?
- The photo now uses an Unsplash placeholder
- To use your own photo, replace the URL in `assets/profile.ts`

## Next Steps

1. Configure Gmail App Password (see above)
2. Start both servers
3. Test the contact form
4. Replace placeholder profile photo with your own
5. Deploy to production (Vercel for frontend, Heroku/Railway for backend)

# Google Drive Video Manager - Setup Guide

## 📋 Requirements
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Google Account
- Internet connection

## ⚙️ Setup Instructions

### Step 1: Create a Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a Project" → "NEW PROJECT"
3. Enter name: "Video Manager" → Create
4. Wait for project creation

### Step 2: Enable Google Drive API
1. Go to APIs & Services → Library
2. Search for "Google Drive API"
3. Click on it and press "ENABLE"

### Step 3: Create OAuth 2.0 Credentials
1. Go to APIs & Services → Credentials
2. Click "Create Credentials" → "OAuth client ID"
3. Choose "Web application"
4. Under "Authorized JavaScript origins" add:
   - `http://localhost`
   - `http://localhost:8000`
   - `http://localhost:3000`
   - `http://127.0.0.1`
   - Your website URL (if deploying online)
5. Under "Authorized redirect URIs" add the same URLs
6. Copy the Client ID

### Step 4: Get API Key
1. In Credentials page, click "Create Credentials" → "API Key"
2. Copy the API Key

### Step 5: Update Configuration
Edit `app.js` and replace:
```javascript
const CLIENT_ID = 'YOUR_CLIENT_ID.apps.googleusercontent.com';
const API_KEY = 'YOUR_API_KEY';
```

With your actual credentials from Steps 3 and 4.

Example:
```javascript
const CLIENT_ID = '123456789-abcdefgh.apps.googleusercontent.com';
const API_KEY = 'AIzaSyDummyKeyExample12345';
```

## 🚀 Running the Website

### Option 1: Local Server (Recommended)
**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open: `http://localhost:8000`

**Using Node.js:**
```bash
# Install http-server
npm install -g http-server

# Run server
http-server
```

### Option 2: Direct File (Limited - May have CORS issues)
Simply double-click `index.html` in File Explorer

⚠️ **Note:** Direct file opening may have limitations with Google Drive API due to browser security restrictions.

## 🎯 Features

✅ **Login/Logout** - Secure Google authentication
✅ **Upload Videos** - Drag & drop or click to upload
✅ **View Videos** - Browse all uploaded videos
✅ **Play Videos** - Stream videos directly
✅ **Download Videos** - Download videos to your device
✅ **Delete Videos** - Remove videos from Google Drive
✅ **Responsive Design** - Works on desktop, tablet, and mobile

## 🔒 Security Notes

- The app uses OAuth 2.0 for secure authentication
- Your credentials are only shared with Google
- Videos are stored in your own Google Drive
- Never share your API keys in public code

## 📱 Usage Tips

1. **Upload**: Drag videos to the upload area or click to browse
2. **Play**: Click the "▶ Play" button on any video card
3. **Download**: Click "📥 Download" in the video player modal
4. **Delete**: Click "🗑️ Delete" to remove a video
5. **Refresh**: Click "🔄 Refresh" to reload the video list

## ⚠️ Limitations & Quotas

- **File Size**: Current limit is 100MB per upload (configurable in `app.js`)
- **API Quota**: Free tier has 10,000 requests per day
- **Video Format**: Supports all common video formats (MP4, MKV, AVI, etc.)

## 🐛 Troubleshooting

### Issue: "Failed to load Google Drive API"
- Check if CLIENT_ID and API_KEY are correctly set
- Verify Google Drive API is enabled in Cloud Console
- Ensure localhost is in Authorized origins

### Issue: Blank page after login
- Check browser console (F12) for error messages
- Verify API credentials in `app.js`
- Clear browser cache and try again

### Issue: Upload fails
- Check file size (max 100MB)
- Verify Google Drive has storage space
- Try refreshing the page

### Issue: Videos don't appear
- Click "🔄 Refresh" button
- Check Google Drive directly to confirm upload
- Verify API quotas aren't exceeded

## 📧 Support

For more information:
- [Google Drive API Docs](https://developers.google.com/drive)
- [OAuth 2.0 Guide](https://developers.google.com/identity/protocols/oauth2)

---

**Version:** 1.0  
**Last Updated:** January 2026

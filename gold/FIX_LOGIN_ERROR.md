# 🔍 Verify Your Google Cloud Setup - CHECKLIST

## ❌ Error Nakita Mo:
```
Error initializing Google API: Object
Failed to load resource: 400 ()
```

**This means:** Your CLIENT_ID may not be properly authorized sa Google Cloud Console.

---

## ✅ VERIFICATION STEPS

### Step 1: Check Google Cloud Console

1. **Go to:** https://console.cloud.google.com/
2. **Login** gamit ang same Google account
3. **Select project:** "Video Manager" (sa dropdown taas)
4. **Go to:** APIs & Services → Credentials

### Step 2: Verify OAuth Client ID

May makikita ka ng credentials list:

```
┌──────────────────────────────────┐
│ OAuth 2.0 Client IDs             │
├──────────────────────────────────┤
│ Name: Web application            │
│ Client ID: 12345-abcd...         │
│ Created: Date                    │
│ Last used: (none)                │
└──────────────────────────────────┘
```

1. **Click** ang "Web application" entry
2. **Copy ang Client ID** exactly (buong string)
3. **Paste dito sa app.js line 2:**
   ```javascript
   const CLIENT_ID = 'PASTE_HERE';
   ```

### Step 3: Verify Authorized Origins

Same page, scroll down:

```
┌──────────────────────────────────────┐
│ Authorized JavaScript origins        │
├──────────────────────────────────────┤
│ http://localhost:8000                │
│ http://localhost                     │
│ http://127.0.0.1:8000               │
└──────────────────────────────────────┘
```

**CHECK IF THESE ARE LISTED:**
- [ ] `http://localhost:8000`
- [ ] `http://localhost`
- [ ] `http://127.0.0.1`

**If missing, add them:**
1. Click "ADD URI"
2. Type: `http://localhost:8000`
3. Click "ADD URI" again
4. Type: `http://localhost`
5. Repeat para sa `http://127.0.0.1:8000`
6. Click "SAVE"

### Step 4: Verify Google Drive API is Enabled

1. **Go to:** APIs & Services → Library
2. **Search:** "Google Drive API"
3. **Click:** Google Drive API
4. **Check:** May blue button na "DISABLE" (meaning enabled) o "ENABLE" (click to enable)

### Step 5: Verify Consent Screen

1. **Go to:** APIs & Services → OAuth consent screen
2. **Check:** 
   - [ ] App name: "Video Manager"
   - [ ] User support email: filled
   - [ ] Developer contact: filled
   - [ ] Scopes: `https://www.googleapis.com/auth/drive`
   - [ ] Test users: Your Gmail added

---

## 🔧 Quick Fix Steps

If something is wrong, here's how to fix:

### If CLIENT_ID is wrong:
1. Get correct one from Google Cloud Console (Credentials page)
2. Open `app.js` in text editor
3. Line 2, replace:
   ```javascript
   const CLIENT_ID = 'CORRECT_ID_FROM_CONSOLE';
   ```
4. Save file
5. Refresh browser (F5)

### If Authorized origins missing:
1. Go to Google Cloud Console
2. Credentials → Web application
3. Add all localhost URLs:
   - http://localhost:8000
   - http://localhost
   - http://127.0.0.1
   - http://127.0.0.1:8000
4. Click "SAVE"
5. Wait 2-3 minutes
6. Refresh browser (F5)

### If Google Drive API not enabled:
1. Go to APIs & Services → Library
2. Search "Google Drive API"
3. Click "ENABLE"
4. Wait for it to enable
5. Refresh browser (F5)

---

## 🎯 Final Test

After verifying everything:

1. **Refresh browser:** F5
2. **Open Console:** F12
3. **Look for messages:**
   - ✅ "Loading Google API..."
   - ✅ "Google Auth library loaded"
   - ✅ "Client ID: 6777352096..." (your actual ID)
   - ✅ "GAPI Client initialized successfully"
4. **Click:** "Login sa Google Drive" button
5. **Should appear:** Google login popup

---

## 🚨 If Still Di Nagana

Do this:

1. **Take screenshot** of console errors
2. **Go to** Google Cloud Console Credentials page
3. **Take screenshot** ng Authorized JavaScript origins
4. **Share** both screenshots

Most likely issue: **CLIENT_ID hindi match o origins missing**

---

## 📋 Credentials Format Check

Your credentials should look like:

```javascript
// ✅ CORRECT format:
const CLIENT_ID = '123456789-abcdefgh.apps.googleusercontent.com';
const API_KEY = 'AIzaSyDummyKeyWith_RandomCharacters...';

// ❌ WRONG format:
const CLIENT_ID = 'YOUR_CLIENT_ID.apps.googleusercontent.com';  // Still has "YOUR_"
const API_KEY = 'YOUR_API_KEY';  // Still has "YOUR_"
```

Make sure both have **actual values**, not placeholders!

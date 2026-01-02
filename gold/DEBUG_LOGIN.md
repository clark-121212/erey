# 🔧 Debug Login Issues - Step by Step

## 🚀 Quick Test

1. **Open browser:** http://localhost:8000
2. **Press F12** (Developer Tools)
3. **Click "Console" tab**
4. **Click "Login sa Google Drive" button**
5. **Check console para sa messages:**

### ✅ Should see:
```
🔄 Loading Google API...
✅ Google Auth library loaded
Client ID: 6777352096-r8nfnin...
API Key: AIzaSyCtR_JrYJzL...
✅ GAPI Client initialized successfully
```

### ❌ If may error, check below:

---

## 🔍 Common Issues & Fixes

### Issue 1: "Failed to load Google Drive API"
**Makikita sa console:**
```
❌ Error initializing Google API: 
    error: "invalid_client"
```

**Possible Causes:**
1. ❌ Wrong CLIENT_ID (copy-paste error)
2. ❌ Wrong API_KEY (copy-paste error)
3. ❌ Localhost URL not in Google Cloud Console "Authorized origins"
4. ❌ API credentials deleted or changed

**How to Fix:**
1. Go to: https://console.cloud.google.com/
2. Select your project "Video Manager"
3. Go to: APIs & Services → Credentials
4. Look for "OAuth 2.0 Client IDs" → "Web application"
5. Verify the client ID matches sa app.js (line 2)
6. Check "Authorized JavaScript origins" - ensure may:
   ```
   http://localhost:8000
   http://localhost
   http://127.0.0.1:8000
   ```
7. If changes, save at refresh browser

---

### Issue 2: "blocked by CORS policy"
**Makikita sa console:**
```
❌ Access to XMLHttpRequest at 'https://apis.google.com/js/api.js'
   has been blocked by CORS policy
```

**This Usually Means:**
- Ang page ay naka-open directly (file://)
- Not through localhost server

**How to Fix:**
1. **Make sure server is running:**
   ```powershell
   python -m http.server 8000
   ```
2. **Open sa browser:**
   ```
   http://localhost:8000
   ```
   (NOT: file:///C:/Users/...)

---

### Issue 3: "Cannot read property 'getAuthInstance'"
**Makikita sa console:**
```
❌ TypeError: Cannot read property 'getAuthInstance' of undefined
```

**This Means:**
- GAPI library di successfully na-load
- Or CLIENT_ID/API_KEY are wrong format

**How to Fix:**
1. Check CLIENT_ID format - should be like:
   ```
   123456789-abcdefgh.apps.googleusercontent.com
   ```
   (May hyphen at ".apps.googleusercontent.com")

2. Check API_KEY format - should be like:
   ```
   AIzaSyDummyKeyWith...RandomCharacters
   ```
   (Starts with "AIzaSy")

3. Re-copy from Google Cloud Console:
   - Credentials page
   - Copy exactly (including the whole string)

---

### Issue 4: "Login button na click but nothing happens"
**Possible Causes:**

1. **Page didn't load properly**
   - F12 → Console tab
   - Check for any red errors
   - Refresh page (F5)

2. **Auth not initialized**
   - Look for message: `✅ GAPI Client initialized successfully`
   - If missing, may error bago yan

3. **Popup blocked**
   - Google login may popup window
   - Check kung may popup blocker
   - Allow popups from localhost:8000

---

## 📋 Full Debugging Checklist

- [ ] Server running (python -m http.server 8000)
- [ ] Opened sa http://localhost:8000 (not file://)
- [ ] CLIENT_ID copied correctly sa app.js
- [ ] API_KEY copied correctly sa app.js
- [ ] Localhost URLs sa "Authorized origins" sa Google Cloud
- [ ] Google Drive API enabled sa Google Cloud
- [ ] Consent screen setup complete
- [ ] Test user (Gmail) added sa consent screen
- [ ] F12 → Console showing NO red errors
- [ ] F12 → Console showing green checkmarks (✅)

---

## 🎯 Step-by-Step Verification

### Step 1: Check Console Messages
```
Open F12 → Console
Look para sa messages na nagsisimula with ✅ or ❌
```

### Step 2: Verify Credentials in app.js
```javascript
// Line 2-3 should have ACTUAL values, not "YOUR_..."
const CLIENT_ID = '6777352096-r8nfnin...'; // Should be long string
const API_KEY = 'AIzaSyCtR_JrYJzL...';      // Should be long string
```

### Step 3: Check Google Cloud Console
```
https://console.cloud.google.com/
Project: Video Manager
APIs & Services → Credentials
Check: OAuth 2.0 Client ID has localhost URLs
Check: Google Drive API is ENABLED
```

### Step 4: Test Login
```
1. Refresh page (F5)
2. Wait for "✅ GAPI Client initialized successfully" sa console
3. Click "Login sa Google Drive" button
4. Popup should appear para i-select Google account
5. If popup blocked, allow it
6. Authorize ang app
```

---

## 📞 If Still Di Nagana

1. **Take screenshot** ng console errors (F12 → Console)
2. **Check exact error message** (copy-paste sa notes)
3. **Verify all 3 things:**
   - ✅ CLIENT_ID sa app.js matches Google Cloud Console
   - ✅ API_KEY sa app.js matches Google Cloud Console
   - ✅ Localhost URLs sa "Authorized origins"

4. **Try clearing browser cache:**
   - F12 → Application → Clear storage → Clear all
   - Refresh page

---

**🎓 Remember:** Most login issues are just wrong CLIENT_ID or API_KEY copy-paste. Double-check those first!

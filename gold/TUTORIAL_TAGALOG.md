# 🎓 Detalyadong Tutorial - Google Drive Setup

## STEP 1: Mag-Login sa Google Cloud Console

1. **Pumunta sa:** https://console.cloud.google.com/
2. **Click** ang sign-in button (itaas kanang sulok)
3. **Login** gamit ang iyong Google account
4. Kung walang Google account, gumawa ng isa muna

---

## STEP 2: Lumikha ng Bagong Project

Kapag naka-login na:

1. **Tingnan ang taas ng página** - makikita mo ang "Select a Project" o "Jetli" (ang current project)
2. **Click** sa dropdown na "Select a Project"
3. **Click** sa **"NEW PROJECT"** button (may asul na bagay)
4. **Isulat ang project name:**
   ```
   Video Manager
   ```
5. **Organization:** Iwanan bilang "No organization" (kung wala)
6. **Click** ang blue "CREATE" button
7. **Maghintay** ng ilang segundo habang ginagawa ang project

**Screenshot explanation:** Makikita mo ang loading screen, tapos redirect sa bagong project.

---

## STEP 3: I-Enable ang Google Drive API

Kapag nandito ka na sa bagong project:

1. **Pumunta sa** "APIs & Services" (sa left menu)
   - Kung di mo nakikita ang menu, **click** ang ☰ (hamburger icon) sa itaas left
   
2. **Click** "Library" (nasa left side)

3. **Sa search bar**, i-type:
   ```
   Google Drive API
   ```

4. **Click** ang "Google Drive API" result (ang official na mula Google)

5. **Click ang asul na "ENABLE" button**

6. **Maghintay** ng ilang segundo na mag-load.

✅ **Tapos na!** Google Drive API ay naka-enable na.

---

## STEP 4: Lumikha ng OAuth 2.0 Credentials

Habang nasa Google Drive API page ka pa:

1. **Click** "Credentials" (sa left menu)

2. **Click ang asul na "Create Credentials" button** (sa taas)

3. **Pumili ng "OAuth client ID"**
   - Makikita mo ang dropdown with choices

4. **Biglang magpapakita ng warning:**
   ```
   "To create an OAuth client ID, you must first set a user consent screen."
   ```
   
   **Click** "CONFIGURE CONSENT SCREEN"

### STEP 4A: I-Setup ang Consent Screen

**Makikita mo ang page na may 3 steps (tabs sa itaas):**
```
Step 1: OAuth consent screen  (nandito ka na)
Step 2: Scopes               (susunod)
Step 3: Test users           (pagkatapos)
```

**FORM na makikita mo:**
```
App name (text field):           → I-type: Video Manager
User support email (dropdown):   → Piliin ang iyong Gmail
Developer contact (email):       → I-type ang iyong Gmail
```

**Pagkatapos i-fill lahat:**
1. **Scroll down** hanggang makita ang button na "SAVE AND CONTINUE" (asul)
2. **Click** ang "SAVE AND CONTINUE" button

---

## STEP 4B: Scopes Section (IMPORTANT!)

**Automatic mag-proceed sa Step 2 - Scopes**

Makikita mo ang screen na ito:

```
┌────────────────────────────────────────┐
│ OAuth consent screen | Scopes | Test users
│                                        │
│ Scopes                                 │
│ Which scopes does your app need?       │
│                                        │
│ [ADD OR REMOVE SCOPES]  ← CLICK DITO! │
│                                        │
│ Currently, no scopes are selected.     │
│ ...                                    │
└────────────────────────────────────────┘
```

**Follow these steps:**

1. **Click** ang button na "ADD OR REMOVE SCOPES"

2. **Magbubukas ang popup window** na may search bar sa taas

3. **I-type:** `drive` (sa search bar)

4. **Makikita mo ang checklist:**
   ```
   ☐ .../auth/drive
   ☐ .../auth/drive.appdata  
   ☐ .../auth/drive.file
   ```

5. **I-click ang FIRST checkbox:**
   ```
   ☑ https://www.googleapis.com/auth/drive
   ```

6. **Click** ang "UPDATE" button (sa baba ng popup)

7. **I-close ang popup**, makikita mo sa Scopes page na nag-appear na:
   ```
   Google Drive API
   ... /auth/drive
   ```

8. **Click** "SAVE AND CONTINUE" (baba ng page, blue button)

---

## STEP 4C: Test Users Section

**Automatic mag-proceed sa Step 3 - Test users**

Makikita mo:

```
┌────────────────────────────────────────┐
│ OAuth consent screen | Scopes | Test users
│                                        │
│ Add test users                         │
│ These users can see the content your   │
│ app serves...                          │
│                                        │
│ [ADD USERS]  ← CLICK DITO!            │
│                                        │
│ No test users yet                      │
└────────────────────────────────────────┘
```

**Follow these steps:**

1. **Click** "ADD USERS"

2. **Popup window magbubukas**, may text field:
   ```
   Enter email addresses
   (separated by commas)
   ```

3. **I-paste:** Ang iyong Gmail email address
   ```
   example: jetli@gmail.com
   ```

4. **Click** "ADD" button

5. **Makikita mo na ang email ay nag-appear na sa list**

6. **Click** "SAVE AND CONTINUE"

---

## STEP 4D: Review / Summary

**Makikita mo:**

```
┌────────────────────────────────────────┐
│ Review your OAuth consent screen settings
│                                        │
│ App name: Video Manager                │
│ User support email: ___@gmail.com      │
│ Scopes: Google Drive API               │
│ Test users: ___@gmail.com              │
│                                        │
│ [BACK TO DASHBOARD]                   │
└────────────────────────────────────────┘
```

**Click** "BACK TO DASHBOARD"

✅ **Tapos na ang Consent Screen setup!**

---

## STEP 4B: I-Create ang OAuth Client ID

Bumalik ka sa Credentials page:

1. **Click** "Credentials" (left menu) kung hindi ka doon pa

2. **Click "Create Credentials"** button ulit

3. **Piliin "OAuth client ID"**

4. **Piliin ang application type:**
   - **Click** "Web application"

5. **I-set ang Authorized origins:**
   - **Click** "ADD URI" 
   - **I-paste ang bawat isa:**
     ```
     http://localhost:8000
     http://localhost:3000
     http://localhost
     http://127.0.0.1:8000
     http://127.0.0.1
     ```
   - **Para sa bawat isa, click "ADD URI"**

6. **I-set ang Authorized redirect URIs:**
   - **Click** "ADD URI"
   - **I-paste ang same URLs (copy-paste same as above)**

7. **Click** "CREATE"

8. **Makikita mo ang popup na may:**
   ```
   Client ID: 123456789-abcdefgh.apps.googleusercontent.com
   Client secret: AaBbCcDdEeFfGgHhIi...
   ```

9. **Copy ang Client ID** (i-click ang copy icon o select+Ctrl+C)
   - **Save ito sa Notes o Notepad muna**

10. **Pwede mo nang i-close ang popup**

---

## STEP 5: Kunin ang API Key

Habang nasa Credentials page:

1. **Click** "Create Credentials" ulit

2. **Piliin "API Key"** (hindi OAuth)

3. **Automatic magge-generate, makikita mo:**
   ```
   API Key: AIzaSyDummyKeyExample...
   ```

4. **Copy din ang API Key**
   - **Save sa same Notes**

✅ **Ngayon mayroon ka na ng:**
- ✅ Client ID
- ✅ API Key

---

## STEP 6: I-Update ang app.js File

Ngayon bumalik sa iyong website files:

### Sa VS Code o Text Editor:

1. **Buksan ang `app.js` file**
   - Mahahanap mo sa folder na `c:\Users\Jetli\OneDrive\Documents\gold\`

2. **Hanapin ang linya (itaas ng file):**
   ```javascript
   const CLIENT_ID = 'YOUR_CLIENT_ID.apps.googleusercontent.com';
   const API_KEY = 'YOUR_API_KEY';
   ```

3. **I-replace ang:**
   ```javascript
   YOUR_CLIENT_ID
   ```
   
   **Gamit ang iyong actual Client ID**
   
   **Example:**
   ```javascript
   const CLIENT_ID = '123456789-abcdefgh.apps.googleusercontent.com';
   ```

4. **I-replace din ang:**
   ```javascript
   YOUR_API_KEY
   ```
   
   **Gamit ang iyong actual API Key**
   
   **Example:**
   ```javascript
   const API_KEY = 'AIzaSyDummyKeyExample12345';
   ```

5. **Save ang file** (Ctrl+S)

✅ **TAPOS NA!**

---

## STEP 7: I-Test ang Website

1. **Mag-open ng PowerShell** (Windows Terminal)

2. **Pumunta sa folder:**
   ```powershell
   cd "C:\Users\Jetli\OneDrive\Documents\gold"
   ```

3. **I-start ang server:**
   ```powershell
   python -m http.server 8000
   ```
   
   **Or kung yan hindi gumagana, gamitin:**
   ```powershell
   py -m http.server 8000
   ```

4. **Makikita mo:**
   ```
   Serving HTTP on 0.0.0.0 port 8000 ...
   ```

5. **Buksan ang browser at pumunta sa:**
   ```
   http://localhost:8000
   ```

6. **Click** "Login sa Google Drive" button

7. **Pipiliin ka ng account at mag-authorize**

8. **Kung lahat ay naka-setup ng tama, makikita mo:**
   - ✅ Upload area
   - ✅ Video list
   - ✅ Logout button

---

## ⚠️ Common Issues & Solutions

### Problem 1: "Unauthorized client"
**Solution:**
- Check kung correct ang CLIENT_ID sa app.js
- Verify ang Authorized origins sa Google Cloud Console
- Ensure ang localhost URLs ay listed

### Problem 2: "API error" or "Drive API not enabled"
**Solution:**
- Bumalik sa Google Cloud Console
- Verify na enabled ang Google Drive API
- Maghintay 2-3 minuto para sa changes na mag-propagate

### Problem 3: Blank page o white screen
**Solution:**
- Open browser DevTools (F12)
- Click "Console" tab
- Tingnan ang error messages
- Share ang error sa coding buddy

### Problem 3: File upload fails
**Solution:**
- Check ang file size (less than 100MB)
- Verify na may storage sa Google Drive
- Check ang network connection

---

## 🎯 Checklist

Bago mag-test, ensure na:

- [ ] Gumawa ng Google Cloud Project
- [ ] Naka-enable ang Google Drive API
- [ ] Nag-setup ng Consent Screen (External)
- [ ] Nag-add ng Test User (iyong Gmail)
- [ ] Nag-create ng OAuth Client ID
- [ ] Nag-add ng localhost URLs sa Authorized origins
- [ ] Nag-create ng API Key
- [ ] Nag-update ng CLIENT_ID sa app.js
- [ ] Nag-update ng API_KEY sa app.js
- [ ] Nag-save ng app.js
- [ ] Nag-start ng local server (python http.server)
- [ ] Nag-open ng http://localhost:8000

---

## � Visual Guide - Saan Makikita ang Everything

### Consent Screen Flow:

```
STEP 1: Form Page (App name, Email)
            ↓
      [SAVE AND CONTINUE]
            ↓
STEP 2: Scopes Page (DRY DITO!)
      ┌─────────────────────────────────┐
      │ SCOPES                          │
      │ ☑ .../auth/drive (ilagay mo)   │
      │ [ADD OR REMOVE SCOPES] button   │
      │                                 │
      │ [SAVE AND CONTINUE]             │
      └─────────────────────────────────┘
            ↓
STEP 3: Test Users Page
      ┌─────────────────────────────────┐
      │ ADD USERS                       │
      │ [Your Gmail Here]               │
      │ [SAVE AND CONTINUE]             │
      └─────────────────────────────────┘
            ↓
STEP 4: Summary/Review
      ┌─────────────────────────────────┐
      │ Review all settings             │
      │ [BACK TO DASHBOARD]             │
      └─────────────────────────────────┘
```

---



- [Google Cloud Console](https://console.cloud.google.com/)
- [Google Drive API Docs](https://developers.google.com/drive)
- [OAuth 2.0 Setup](https://developers.google.com/identity/protocols/oauth2)

---

**Need help?** Check ang browser console (F12) para sa detailed errors! 🐛

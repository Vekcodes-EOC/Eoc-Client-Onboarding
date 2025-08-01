# Google Sheets Integration Setup

## Step 1: Create Google Cloud Project & Enable API

1. **Go to [Google Cloud Console](https://console.cloud.google.com/)**
2. **Create New Project:**
   - Click "Select a project" → "New Project"
   - Name: "Project Requirements Form"
   - Click "Create"

3. **Enable Google Sheets API:**
   - Go to "APIs & Services" → "Library"
   - Search "Google Sheets API"
   - Click it → Press "Enable"

## Step 2: Create OAuth Credentials

1. **Go to "APIs & Services" → "Credentials"**
2. **Click "Create Credentials" → "OAuth 2.0 Client IDs"**
3. **Configure OAuth Consent Screen** (if prompted):
   - User Type: "External"
   - App name: "Project Requirements Form"
   - User support email: Your email
   - Developer contact: Your email
   - Add your email to test users

4. **Create OAuth Client:**
   - Application type: "Web application"
   - Name: "Project Requirements App"
   - Authorized redirect URIs:
     - `http://localhost:5173/oauth/callback`
     - `https://yourdomain.com/oauth/callback` (replace with your domain)

5. **Copy the Client ID and Client Secret** (you'll need these)

## Step 3: Create Google Sheet

1. **Go to [Google Sheets](https://sheets.google.com/)**
2. **Create new spreadsheet**
3. **Name it: "Project Requirements"**
4. **Copy Spreadsheet ID from URL:**
   ```
   https://docs.google.com/spreadsheets/d/COPY_THIS_PART/edit
   ```

## Step 4: Configure Your App (Choose One Method)

### Method A: Using Supabase Secrets (Recommended - Most Secure)

Since your project has Supabase enabled, use Supabase secrets:

1. **Go to your Supabase dashboard**
2. **Navigate to Project Settings → Edge Functions → Secrets**
3. **Add these secrets:**
   - `GOOGLE_CLIENT_ID` → Your Client ID from Step 2
   - `GOOGLE_CLIENT_SECRET` → Your Client Secret from Step 2
   - `GOOGLE_SPREADSHEET_ID` → Your Spreadsheet ID from Step 3
   - `GOOGLE_REDIRECT_URI` → `http://localhost:5173/oauth/callback` (dev) or your production URL

### Method B: Browser Console (Development Only)

**For quick testing, open browser console (F12) and run:**

```javascript
// Replace with YOUR actual values
localStorage.setItem('google_client_id', 'YOUR_CLIENT_ID_HERE');
localStorage.setItem('google_client_secret', 'YOUR_CLIENT_SECRET_HERE');
localStorage.setItem('google_spreadsheet_id', 'YOUR_SPREADSHEET_ID_HERE');
localStorage.setItem('google_sheet_name', 'Project Requirements');
localStorage.setItem('google_redirect_uri', 'http://localhost:5173/oauth/callback');
```

**Example:**
```javascript
localStorage.setItem('google_client_id', '123456789-abc.apps.googleusercontent.com');
localStorage.setItem('google_client_secret', 'GOCSPX-abc123def456');
localStorage.setItem('google_spreadsheet_id', '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms');
localStorage.setItem('google_sheet_name', 'Project Requirements');
localStorage.setItem('google_redirect_uri', 'http://localhost:5173/oauth/callback');
```

## Step 5: Test Integration

1. **Fill out the project form**
2. **Click submit** - you'll be redirected to Google OAuth
3. **Grant permissions**
4. **You'll return to your app** - data should appear in your Google Sheet

## Common Issues & Solutions

- **"Redirect URI mismatch"** → Check your redirect URI matches exactly in Google Console
- **"Access denied"** → Ensure Google Sheets API is enabled
- **"Invalid credentials"** → Double-check your Client ID and Secret
- **"Spreadsheet not found"** → Verify Spreadsheet ID and ensure sheet is accessible
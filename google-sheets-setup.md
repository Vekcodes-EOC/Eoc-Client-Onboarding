# Google Sheets Integration Setup

Follow these steps to configure Google Sheets integration for your project requirements form.

## Step 1: Create a Google Cloud Project

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a project" and then "New Project"
3. Enter a project name (e.g., "Project Requirements Form")
4. Click "Create"

## Step 2: Enable Google Sheets API

1. In the Google Cloud Console, go to "APIs & Services" > "Library"
2. Search for "Google Sheets API"
3. Click on it and press "Enable"

## Step 3: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. If prompted, configure the OAuth consent screen:
   - Choose "External" user type
   - Fill in required information (App name, User support email, Developer contact)
   - Add your email to test users
4. For Application type, select "Web application"
5. Add these Authorized redirect URIs:
   - `http://localhost:5173/oauth/callback` (for development)
   - `https://yourdomain.com/oauth/callback` (for production)
6. Click "Create"
7. Copy the Client ID and Client Secret

## Step 4: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com/)
2. Create a new spreadsheet
3. Name it "Project Requirements" (or your preferred name)
4. Copy the Spreadsheet ID from the URL:
   - URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
   - The SPREADSHEET_ID is the long string between `/d/` and `/edit`

## Step 5: Configure Environment Variables

You need to add your Google credentials for the integration to work. Here's exactly where to add them:

### For Development (Browser Console Method):

1. **Open your browser's developer tools** (Press F12 or right-click → "Inspect")
2. **Go to the Console tab**
3. **Copy and paste the following commands one by one**, replacing the placeholder values:

```javascript
// Replace YOUR_CLIENT_ID with the Client ID from Step 3
localStorage.setItem('google_client_id', 'YOUR_CLIENT_ID_HERE');

// Replace YOUR_CLIENT_SECRET with the Client Secret from Step 3  
localStorage.setItem('google_client_secret', 'YOUR_CLIENT_SECRET_HERE');

// Replace YOUR_SPREADSHEET_ID with the ID from Step 4
localStorage.setItem('google_spreadsheet_id', 'YOUR_SPREADSHEET_ID_HERE');

// Set the sheet name (keep as is unless you named your sheet differently)
localStorage.setItem('google_sheet_name', 'Project Requirements');

// Set the redirect URI (keep as is for development)
localStorage.setItem('google_redirect_uri', 'http://localhost:5173/oauth/callback');
```

**Example with real values:**
```javascript
localStorage.setItem('google_client_id', '123456789-abcdefghijk.apps.googleusercontent.com');
localStorage.setItem('google_client_secret', 'GOCSPX-1234567890abcdefghijklmnop');
localStorage.setItem('google_spreadsheet_id', '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms');
localStorage.setItem('google_sheet_name', 'Project Requirements');
localStorage.setItem('google_redirect_uri', 'http://localhost:5173/oauth/callback');
```

### For Production Environment:
In your hosting platform (Vercel, Netlify, etc.), add these environment variables:
- `GOOGLE_CLIENT_ID` → Your Client ID from Step 3
- `GOOGLE_CLIENT_SECRET` → Your Client Secret from Step 3
- `GOOGLE_SPREADSHEET_ID` → Your Spreadsheet ID from Step 4
- `GOOGLE_SHEET_NAME` → "Project Requirements" (or your custom sheet name)
- `GOOGLE_REDIRECT_URI` → "https://yourdomain.com/oauth/callback" (your production URL)

## Step 6: Create OAuth Callback Handler

Create a new page to handle the OAuth callback:

```typescript
// src/pages/OAuthCallback.tsx
import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { GoogleSheetsService } from '@/lib/googleSheets';

const OAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const code = searchParams.get('code');
    if (code) {
      const googleSheetsService = new GoogleSheetsService();
      googleSheetsService.handleOAuthCallback(code)
        .then(() => {
          navigate('/', { replace: true });
        })
        .catch((error) => {
          console.error('OAuth callback error:', error);
          navigate('/', { replace: true });
        });
    }
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Authorizing...</h2>
        <p className="text-muted-foreground">Please wait while we complete the authorization process.</p>
      </div>
    </div>
  );
};

export default OAuthCallback;
```

## Step 7: Add Route for OAuth Callback

Add the OAuth callback route to your router configuration.

## Step 8: Test the Integration

1. Fill out the project requirements form
2. On first submission, you'll be redirected to Google OAuth
3. Grant permissions to access your Google Sheets
4. You'll be redirected back to your app
5. The form data should now be saved to your Google Sheet

## Security Notes

- Never expose your Client Secret in frontend code for production
- Consider implementing a backend proxy for handling OAuth tokens
- The current implementation stores tokens in localStorage for simplicity
- For production, implement proper token security measures

## Troubleshooting

1. **"Redirect URI mismatch"**: Ensure your redirect URI in Google Cloud Console matches exactly
2. **"Access denied"**: Check that the Google Sheets API is enabled
3. **"Invalid credentials"**: Verify your Client ID and Client Secret are correct
4. **"Spreadsheet not found"**: Ensure the Spreadsheet ID is correct and the sheet is accessible
# Google Sheets Integration Setup (Google Apps Script Method)

## Step 1: Create Google Sheet

1. **Go to [Google Sheets](https://sheets.google.com/)**
2. **Create new spreadsheet**
3. **Name it: "Project Requirements"**
4. **Copy the Spreadsheet ID from URL:**
   ```
   https://docs.google.com/spreadsheets/d/COPY_THIS_PART/edit
   ```

## Step 2: Create Google Apps Script

1. **Go to [script.google.com](https://script.google.com/)**
2. **Click "New Project"**
3. **Replace the default code with:**

```javascript
function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Open your Google Sheet (replace with your sheet ID from Step 1)
    const sheet = SpreadsheetApp.openById('YOUR_SPREADSHEET_ID_HERE').getActiveSheet();
    
    // Prepare the row data
    const rowData = [
      new Date(), // Timestamp
      data.companyName,
      data.productDescription,
      data.targetUsers,
      data.problemSolution,
      data.essentialFeatures,
      data.designPreferences,
      data.competitors,
      data.platformPriority,
      data.userRoles,
      data.integrations,
      data.fileHandling,
      data.securityConcerns,
      data.biggestConcern
    ];
    
    // Add headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      const headers = [
        'Timestamp', 'Company Name', 'Product Description', 'Target Users',
        'Problem Solution', 'Essential Features', 'Design Preferences', 
        'Competitors', 'Platform Priority', 'User Roles', 'Integrations',
        'File Handling', 'Security Concerns', 'Biggest Concern'
      ];
      sheet.appendRow(headers);
    }
    
    // Add the data
    sheet.appendRow(rowData);
    
    return ContentService
      .createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. **Replace `YOUR_SPREADSHEET_ID_HERE` with your actual Spreadsheet ID from Step 1**

## Step 3: Deploy Google Apps Script

1. **Click "Deploy" → "New deployment"**
2. **Choose type: "Web app"**
3. **Description: "Project Requirements Form Handler"**
4. **Execute as: "Me"**
5. **Who has access: "Anyone"**
6. **Click "Deploy"**
7. **Copy the Web App URL** (looks like: `https://script.google.com/macros/s/ABC123.../exec`)

## Step 4: Configure Your App

**Open browser console (F12) and run:**

```javascript
// Replace with your Web App URL from Step 3
localStorage.setItem('google_script_url', 'YOUR_WEB_APP_URL_HERE');
```

**Example:**
```javascript
localStorage.setItem('google_script_url', 'https://script.google.com/macros/s/AKfycbw123ABC.../exec');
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
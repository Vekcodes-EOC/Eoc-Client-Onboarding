# Google Sheets Integration Setup

To connect your form to Google Sheets, you have several options:

## Option 1: Google Apps Script (Recommended)

1. Go to [Google Apps Script](https://script.google.com/)
2. Create a new project
3. Paste this code:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.openById('YOUR_SPREADSHEET_ID').getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  
  // Add headers if this is the first submission
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, 13).setValues([[
      'Timestamp', 'Company Name', 'Product Description', 'Target Users',
      'Problem Solution', 'Essential Features', 'Design Preferences',
      'Platform Priority', 'User Roles', 'Integrations', 'File Handling',
      'Security Concerns', 'Biggest Concern'
    ]]);
  }
  
  // Add the form data
  sheet.appendRow([
    data.timestamp,
    data.companyName,
    data.productDescription,
    data.targetUsers,
    data.problemSolution,
    data.essentialFeatures,
    data.designPreferences,
    data.platformPriority,
    data.userRoles,
    data.integrations,
    data.fileHandling,
    data.securityConcerns,
    data.biggestConcern
  ]);
  
  return ContentService.createTextOutput('Success');
}
```

4. Deploy as a web app (Anyone can access)
5. Copy the web app URL
6. Replace `YOUR_WEBHOOK_URL_HERE` in the code with your web app URL
7. Replace `YOUR_SPREADSHEET_ID` with your Google Sheets ID

## Option 2: Zapier Webhook

1. Create a Zapier account
2. Create a new Zap with "Webhooks by Zapier" as trigger
3. Choose "Catch Hook"
4. Copy the webhook URL
5. Connect to Google Sheets as action
6. Map the form fields to spreadsheet columns

## Option 3: Make.com (formerly Integromat)

Similar to Zapier but often more cost-effective for higher volumes.

## Configuration

In `src/components/ProjectRequirementForm.tsx`, line 59, replace:
```javascript
const WEBHOOK_URL = "YOUR_WEBHOOK_URL_HERE";
```

With your actual webhook URL:
```javascript
const WEBHOOK_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
```
# Google Sheets Integration Setup Guide

Follow these steps to connect your project requirement form to Google Sheets using Zapier:

## Step 1: Create a Zapier Account
1. Go to [Zapier.com](https://zapier.com) and sign up for a free account
2. Click "Create Zap" to start building your automation

## Step 2: Set Up the Webhook Trigger
1. **Choose Trigger App**: Search for "Webhooks by Zapier" and select it
2. **Choose Trigger Event**: Select "Catch Hook"
3. **Test Trigger**: Zapier will give you a webhook URL that looks like:
   ```
   https://hooks.zapier.com/hooks/catch/12345678/abcd1234/
   ```
4. **Copy this URL** - you'll need it for the form

## Step 3: Connect Google Sheets
1. **Choose Action App**: Search for "Google Sheets" and select it
2. **Choose Action Event**: Select "Create Spreadsheet Row"
3. **Connect Account**: Sign in to your Google account
4. **Choose Spreadsheet**: Select an existing spreadsheet or create a new one
5. **Choose Worksheet**: Select the worksheet tab (usually "Sheet1")

## Step 4: Map the Form Fields
Map each form field to a Google Sheets column:

| Form Field | Google Sheets Column |
|------------|---------------------|
| timestamp | A (Timestamp) |
| companyName | B (Company Name) |
| productDescription | C (Product Description) |
| targetUsers | D (Target Users) |
| problemSolution | E (Problem Solution) |
| essentialFeatures | F (Essential Features) |
| designPreferences | G (Design Preferences) |
| platformPriority | H (Platform Priority) |
| userRoles | I (User Roles) |
| integrations | J (Integrations) |
| fileHandling | K (File Handling) |
| securityConcerns | L (Security Concerns) |
| biggestConcern | M (Biggest Concern) |

## Step 5: Test and Activate
1. **Test the Zap**: Zapier will try to create a test row in your spreadsheet
2. **Turn on the Zap**: Click "Publish" to activate your automation
3. **Copy the webhook URL** from Step 2 and paste it into the form

## Step 6: Configure the Form
1. Go to Step 4 of the project requirement form
2. Paste your Zapier webhook URL in the "Zapier Webhook URL" field
3. Complete and submit the form

## Troubleshooting
- **CORS Errors**: The form uses `no-cors` mode, so you won't see response details
- **Check Zap History**: Go to your Zapier dashboard to see if the webhook was triggered
- **Verify Data**: Check your Google Sheets to confirm data is being added
- **Test URL**: Make sure your webhook URL is correct and the Zap is turned on

## Optional: Add Headers to Your Spreadsheet
Before testing, you can manually add these headers to row 1 of your Google Sheet:

```
Timestamp | Company Name | Product Description | Target Users | Problem Solution | Essential Features | Design Preferences | Platform Priority | User Roles | Integrations | File Handling | Security Concerns | Biggest Concern
```

This will make your data more organized and easier to read.
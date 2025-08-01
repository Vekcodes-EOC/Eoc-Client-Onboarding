import { GoogleSheetsConfig } from '@/components/GoogleSheetsConfig';

interface FormData {
  companyName: string;
  productDescription: string;
  targetUsers: string;
  problemSolution: string;
  essentialFeatures: string;
  designPreferences: string;
  platformPriority: string;
  userRoles: string;
  integrations: string;
  fileHandling: string;
  securityConcerns: string;
  biggestConcern: string;
}

export class GoogleSheetsService {
  private config: GoogleSheetsConfig;
  private accessToken: string | null = null;

  constructor(config: GoogleSheetsConfig) {
    this.config = config;
  }

  private async getAccessToken(): Promise<string> {
    if (this.accessToken) {
      return this.accessToken;
    }

    // Using service account approach with JWT
    // Note: For production, you should use server-side authentication
    // This is a simplified client-side approach for demonstration
    throw new Error('Google Sheets integration requires server-side authentication. Please use a webhook URL instead or implement proper OAuth flow with redirect URI.');
  }

  async submitToGoogleSheets(formData: FormData): Promise<boolean> {
    try {
      const accessToken = await this.getAccessToken();
      
      // Prepare the data row
      const values = [
        [
          new Date().toISOString(),
          formData.companyName,
          formData.productDescription,
          formData.targetUsers,
          formData.problemSolution,
          formData.essentialFeatures,
          formData.designPreferences,
          formData.platformPriority,
          formData.userRoles,
          formData.integrations,
          formData.fileHandling,
          formData.securityConcerns,
          formData.biggestConcern,
        ]
      ];

      // First, check if headers exist, if not, add them
      await this.ensureHeaders();

      // Append the data
      const response = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}/values/${this.config.sheetName}:append?valueInputOption=RAW`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            values: values,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Google Sheets API error:', errorData);
        throw new Error(`Failed to submit to Google Sheets: ${errorData.error?.message || 'Unknown error'}`);
      }

      return true;
    } catch (error) {
      console.error('Error submitting to Google Sheets:', error);
      throw error;
    }
  }

  private async ensureHeaders(): Promise<void> {
    try {
      const accessToken = await this.getAccessToken();
      
      // Check if the sheet has headers
      const response = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}/values/${this.config.sheetName}!A1:M1`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      const data = await response.json();
      
      // If no values or the first row doesn't have headers, add them
      if (!data.values || data.values.length === 0 || data.values[0].length === 0) {
        const headers = [
          'Timestamp',
          'Company Name',
          'Product Description',
          'Target Users',
          'Problem Solution',
          'Essential Features',
          'Design Preferences',
          'Platform Priority',
          'User Roles',
          'Integrations',
          'File Handling',
          'Security Concerns',
          'Biggest Concern',
        ];

        await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}/values/${this.config.sheetName}!A1:M1?valueInputOption=RAW`,
          {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              values: [headers],
            }),
          }
        );
      }
    } catch (error) {
      console.error('Error ensuring headers:', error);
      // Continue anyway - the submission might still work
    }
  }
}
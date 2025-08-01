interface FormData {
  companyName: string;
  productDescription: string;
  targetUsers: string;
  problemSolution: string;
  essentialFeatures: string;
  designPreferences: string;
  competitors: string;
  platformPriority: string;
  userRoles: string;
  integrations: string;
  fileHandling: string;
  securityConcerns: string;
  biggestConcern: string;
}

interface GoogleSheetsConfig {
  clientId: string;
  clientSecret: string;
  spreadsheetId: string;
  sheetName: string;
  redirectUri: string;
}

export class GoogleSheetsService {
  private config: GoogleSheetsConfig;
  
  constructor() {
    // Load configuration from environment or local storage
    this.config = {
      clientId: process.env.GOOGLE_CLIENT_ID || localStorage.getItem('google_client_id') || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || localStorage.getItem('google_client_secret') || '',
      spreadsheetId: process.env.GOOGLE_SPREADSHEET_ID || localStorage.getItem('google_spreadsheet_id') || '',
      sheetName: process.env.GOOGLE_SHEET_NAME || localStorage.getItem('google_sheet_name') || 'Project Requirements',
      redirectUri: process.env.GOOGLE_REDIRECT_URI || localStorage.getItem('google_redirect_uri') || 'http://localhost:5173/oauth/callback'
    };
  }

  async submitToGoogleSheets(formData: FormData): Promise<boolean> {
    try {
      const accessToken = await this.getAccessToken();
      
      // First ensure headers exist
      await this.ensureHeaders(accessToken);
      
      // Then append the data
      const values = [
        [
          new Date().toISOString(),
          formData.companyName,
          formData.productDescription,
          formData.targetUsers,
          formData.problemSolution,
          formData.essentialFeatures,
          formData.designPreferences,
          formData.competitors,
          formData.platformPriority,
          formData.userRoles,
          formData.integrations,
          formData.fileHandling,
          formData.securityConcerns,
          formData.biggestConcern
        ]
      ];

      const response = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}/values/${this.config.sheetName}:append?valueInputOption=RAW`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            values: values
          })
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return true;
    } catch (error) {
      console.error('Error submitting to Google Sheets:', error);
      throw error;
    }
  }

  private async ensureHeaders(accessToken: string): Promise<void> {
    try {
      // Check if sheet has headers
      const response = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}/values/${this.config.sheetName}!A1:N1`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          }
        }
      );

      const data = await response.json();
      
      // If no data or first row is empty, add headers
      if (!data.values || data.values.length === 0) {
        const headers = [
          'Timestamp',
          'Company Name',
          'Product Description',
          'Target Users',
          'Problem Solution',
          'Essential Features',
          'Design Preferences',
          'Competitors',
          'Platform Priority',
          'User Roles',
          'Integrations',
          'File Handling',
          'Security Concerns',
          'Biggest Concern'
        ];

        await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${this.config.spreadsheetId}/values/${this.config.sheetName}!A1:N1?valueInputOption=RAW`,
          {
            method: 'PUT',
            headers: {
              'Authorization': `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              values: [headers]
            })
          }
        );
      }
    } catch (error) {
      console.error('Error ensuring headers:', error);
    }
  }

  private async getAccessToken(): Promise<string> {
    // Check if we have a stored access token
    const storedToken = localStorage.getItem('google_access_token');
    const tokenExpiry = localStorage.getItem('google_token_expiry');
    
    if (storedToken && tokenExpiry && new Date().getTime() < parseInt(tokenExpiry)) {
      return storedToken;
    }

    // Check if we have a refresh token
    const refreshToken = localStorage.getItem('google_refresh_token');
    if (refreshToken) {
      return await this.refreshAccessToken(refreshToken);
    }

    // If no valid token, initiate OAuth flow
    await this.initiateOAuthFlow();
    throw new Error('OAuth flow initiated. Please complete authorization.');
  }

  private async refreshAccessToken(refreshToken: string): Promise<string> {
    const response = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        client_id: this.config.clientId,
        client_secret: this.config.clientSecret,
        refresh_token: refreshToken,
        grant_type: 'refresh_token',
      }),
    });

    const data = await response.json();
    
    if (data.access_token) {
      localStorage.setItem('google_access_token', data.access_token);
      localStorage.setItem('google_token_expiry', (new Date().getTime() + (data.expires_in * 1000)).toString());
      return data.access_token;
    }

    throw new Error('Failed to refresh access token');
  }

  private async initiateOAuthFlow(): Promise<void> {
    const scope = 'https://www.googleapis.com/auth/spreadsheets';
    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
      `client_id=${this.config.clientId}&` +
      `redirect_uri=${encodeURIComponent(this.config.redirectUri)}&` +
      `scope=${encodeURIComponent(scope)}&` +
      `response_type=code&` +
      `access_type=offline&` +
      `prompt=consent`;

    window.location.href = authUrl;
  }

  async handleOAuthCallback(code: string): Promise<void> {
    const response = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        client_id: this.config.clientId,
        client_secret: this.config.clientSecret,
        code: code,
        grant_type: 'authorization_code',
        redirect_uri: this.config.redirectUri,
      }),
    });

    const data = await response.json();
    
    if (data.access_token) {
      localStorage.setItem('google_access_token', data.access_token);
      localStorage.setItem('google_token_expiry', (new Date().getTime() + (data.expires_in * 1000)).toString());
      
      if (data.refresh_token) {
        localStorage.setItem('google_refresh_token', data.refresh_token);
      }
    }
  }
}
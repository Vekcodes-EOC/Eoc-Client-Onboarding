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

export class GoogleSheetsService {
  private webAppUrl: string;
  
  constructor() {
    // Get the Google Apps Script Web App URL from localStorage or use default
    this.webAppUrl = localStorage.getItem('google_script_url') || 'https://script.google.com/macros/s/AKfycbz_O0PKxchELSaNwOW9MdvdseShTaqpq2mwNYhE2_1uBLTEVuKK7whk3nYnUyXvGgH5pw/exec';
  }

  async submitToGoogleSheets(formData: FormData): Promise<boolean> {
    console.log('Starting Google Sheets submission...');
    console.log('Web App URL:', this.webAppUrl);
    console.log('Form data:', formData);
    
    if (!this.webAppUrl) {
      console.error('No Google Apps Script URL configured');
      throw new Error('Google Apps Script URL not configured. Please set it in localStorage with key "google_script_url"');
    }

    try {
      console.log('Making fetch request to:', this.webAppUrl);
      const response = await fetch(this.webAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      console.log('Response received (no-cors mode)');
      // In no-cors mode, we can't read the response, so we assume success
      console.log('Successfully submitted to Google Sheets (no-cors mode)');

      // In no-cors mode, we can't check response status or read response
      // We'll assume success if no error was thrown
      console.log('Successfully submitted to Google Sheets');
      return true;
    } catch (error) {
      console.error('Error submitting to Google Sheets:', error);
      throw error;
    }
  }

  // Helper method to set the Google Apps Script URL
  static setWebAppUrl(url: string): void {
    localStorage.setItem('google_script_url', url);
  }

  // Helper method to get the current URL
  static getWebAppUrl(): string {
    return localStorage.getItem('google_script_url') || '';
  }
}
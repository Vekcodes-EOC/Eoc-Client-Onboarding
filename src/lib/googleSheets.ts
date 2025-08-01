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
    this.webAppUrl = localStorage.getItem('google_script_url') || 'https://script.google.com/macros/s/AKfycbzmZlnft-mGwDARTmaLNFkFYl3EcZQWvK0FligaCnexNPb8f-D_SV1Ns7If19meg2Lq2w/exec';
  }

  async submitToGoogleSheets(formData: FormData): Promise<boolean> {
    if (!this.webAppUrl) {
      throw new Error('Google Apps Script URL not configured. Please set it in localStorage with key "google_script_url"');
    }

    try {
      const response = await fetch(this.webAppUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error || 'Unknown error occurred');
      }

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
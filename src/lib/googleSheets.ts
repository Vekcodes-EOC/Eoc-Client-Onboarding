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
    this.webAppUrl = localStorage.getItem('google_script_url') || 'https://script.google.com/macros/s/AKfycbz7wlB7vfH27U_tn598Zgi5az-FemJlRN7Y4xSYtQBI9v82NhPUFLS0Th_BUmM6oFW4sw/exec';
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
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('HTTP error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, body: ${errorText}`);
      }

      const result = await response.json();
      console.log('Response result:', result);
      
      if (!result.success) {
        console.error('Google Apps Script returned error:', result.error);
        throw new Error(result.error || 'Unknown error occurred');
      }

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
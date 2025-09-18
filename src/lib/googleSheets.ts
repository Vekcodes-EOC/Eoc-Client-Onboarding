export interface OnboardingFormData {
  // Contact information
  emailAddress: string;
  companyName: string;
  primaryContactName: string; // First and Last Name
  primaryContactTitle: string;

  // Goals & Experience
  leadGoals: string;
  coldEmailExperience: string;

  // Business Details
  uniqueValue: string;
  existingSolutions: string;
  socialProof: string;
  relevanceToPains: string;
  transformationStatement: string;
  productsAndPricing: string;

  // Lead Requirements
  expectedLeadsPerMonth: string;
  leadStatusDescription: string;
  targetCompanySizes: string;
  targetJobTitles: string;
  targetIndustries: string;
  negativeTargeting: string;

  // Communication & Setup
  dncListInfo: string;
  weeklyReportEmails: string;
  leadForwardingEmails: string;
  schedulingLink: string;
  caseStudy: string;
  updates: string;

  // Additional information
  additionalInfo: string;
  additionalNotes: string;

  // System generated
  timestamp: string; // ISO string
}

export class GoogleSheetsService {
  private webAppUrl: string;
  
  constructor() {
    // Get the Google Apps Script Web App URL from localStorage or use default
    this.webAppUrl = localStorage.getItem('google_script_url') || 'https://script.google.com/macros/s/AKfycbxZItexK42NjLPCoICm7grBrIUvnGPDZwiZu2SRFs1KUuYAM0Hqonns2BuqcPd-JGz-TA/exec';
  }

  private mapToScriptPayload(formData: OnboardingFormData): Record<string, string> {
    return {
      emailAddress: formData.emailAddress || '',
      companyName: formData.companyName || '',
      primaryContactName: formData.primaryContactName || '',
      primaryContactTitle: formData.primaryContactTitle || '',
      goalsWithLeads: formData.leadGoals || '',
      coldEmailExperience: formData.coldEmailExperience || '',
      uniqueValue: formData.uniqueValue || '',
      existingAlternatives: formData.existingSolutions || '',
      socialProof: formData.socialProof || '',
      relevanceToPains: formData.relevanceToPains || '',
      transformStatement: formData.transformationStatement || '',
      productsAndPrices: formData.productsAndPricing || '',
      monthlyLeadExpectation: formData.expectedLeadsPerMonth || '',
      leadPreference: formData.leadStatusDescription || '',
      targetCompanySize: formData.targetCompanySizes || '',
      targetJobTitles: formData.targetJobTitles || '',
      targetIndustries: formData.targetIndustries || '',
      canSendDNCList: formData.dncListInfo || '',
      anythingElse: formData.additionalInfo || '',
      weeklyReportEmails: formData.weeklyReportEmails || '',
      leadForwardEmails: formData.leadForwardingEmails || '',
      schedulingLink: formData.schedulingLink || '',
      additionalNotes: formData.additionalNotes || '',
      caseStudy: formData.caseStudy || '',
      negativeTargeting: formData.negativeTargeting || '',
      updates: formData.updates || '',
    };
  }

  async submitToGoogleSheets(formData: OnboardingFormData): Promise<boolean> {
    console.log('Starting Google Sheets submission...');
    console.log('Web App URL:', this.webAppUrl);
    console.log('Form data:', formData);
    
    if (!this.webAppUrl) {
      console.error('No Google Apps Script URL configured');
      throw new Error('Google Apps Script URL not configured. Please set it in localStorage with key "google_script_url"');
    }

    try {
      const payload = this.mapToScriptPayload(formData);
      const useCorsDebug = localStorage.getItem('gs_use_cors') === 'true';
      console.log('Making fetch request to:', this.webAppUrl, 'mode:', useCorsDebug ? 'cors' : 'no-cors');
      const response = await fetch(this.webAppUrl, {
        method: 'POST',
        mode: useCorsDebug ? 'cors' : 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (useCorsDebug) {
        // When CORS is enabled and the script allows it, try to read the response
        try {
          const text = await response.text();
          console.log('CORS response status:', response.status, 'body:', text);
          if (!response.ok) throw new Error(`HTTP ${response.status}: ${text}`);
        } catch (readErr) {
          console.warn('Could not read response body (likely not CORS-enabled):', readErr);
        }
      } else {
        console.log('Request sent in no-cors mode (opaque response). Assuming success if no exception was thrown.');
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
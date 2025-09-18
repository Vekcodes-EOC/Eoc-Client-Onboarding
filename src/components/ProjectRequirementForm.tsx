import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Mail, BriefcaseBusiness, Target, ListChecks, Zap, FileWarning, Inbox, Sparkles } from "lucide-react";
import { GoogleSheetsService, OnboardingFormData } from "@/lib/googleSheets";
import { SuccessPage } from "@/components/SuccessPage";

type FormData = OnboardingFormData;

const ProjectRequirementForm = () => {
  const [formData, setFormData] = useState<FormData>({
    // Contact information
    emailAddress: "",
    companyName: "",
    primaryContactName: "",
    primaryContactTitle: "",

    // Goals & Experience
    leadGoals: "",
    coldEmailExperience: "",

    // Business Details
    uniqueValue: "",
    existingSolutions: "",
    socialProof: "",
    relevanceToPains: "",
    transformationStatement: "",
    productsAndPricing: "",

    // Lead Requirements
    expectedLeadsPerMonth: "",
    leadStatusDescription: "",
    targetCompanySizes: "",
    targetJobTitles: "",
    targetIndustries: "",
    negativeTargeting: "",

    // Communication & Setup
    dncListInfo: "",
    weeklyReportEmails: "",
    leadForwardingEmails: "",
    schedulingLink: "",
    caseStudy: "",
    updates: "",

    // Additional information
    additionalInfo: "",
    additionalNotes: "",

    // System
    timestamp: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const submitToGoogleSheets = async (data: FormData) => {
    try {
      const googleSheetsService = new GoogleSheetsService();
      await googleSheetsService.submitToGoogleSheets(data);
      return true;
    } catch (error) {
      console.error("Error submitting to Google Sheets:", error);
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload: FormData = { ...formData, timestamp: new Date().toISOString() };
      await submitToGoogleSheets(payload);
      
      setIsSuccess(true);

      // Reset form
      setFormData({
        emailAddress: "",
        companyName: "",
        primaryContactName: "",
        primaryContactTitle: "",
        leadGoals: "",
        coldEmailExperience: "",
        uniqueValue: "",
        existingSolutions: "",
        socialProof: "",
        relevanceToPains: "",
        transformationStatement: "",
        productsAndPricing: "",
        expectedLeadsPerMonth: "",
        leadStatusDescription: "",
        targetCompanySizes: "",
        targetJobTitles: "",
        targetIndustries: "",
        negativeTargeting: "",
        dncListInfo: "",
        weeklyReportEmails: "",
        leadForwardingEmails: "",
        schedulingLink: "",
        caseStudy: "",
        updates: "",
        additionalInfo: "",
        additionalNotes: "",
        timestamp: "",
      });
      setCurrentStep(1);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit your project requirements. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return Boolean(isValidEmail(formData.emailAddress) && formData.companyName && formData.primaryContactName);
      case 2:
        return Boolean(formData.leadGoals);
      case 3:
        return Boolean(formData.uniqueValue);
      case 4:
        return Boolean(formData.expectedLeadsPerMonth && formData.targetCompanySizes && formData.targetJobTitles);
      case 5:
        return Boolean(formData.weeklyReportEmails && formData.leadForwardingEmails);
      case 6:
        return true;
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <Mail className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Contact information</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="emailAddress" className="text-sm font-medium">Email Address *</Label>
              <Input
                id="emailAddress"
                type="email"
                value={formData.emailAddress}
                onChange={(e) => handleInputChange("emailAddress", e.target.value)}
                placeholder="e.g., name@company.com"
                pattern="^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"
                className="transition-all duration-300 focus:shadow-glow"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyName" className="text-sm font-medium">Company Name *</Label>
              <Input
                id="companyName"
                value={formData.companyName}
                onChange={(e) => handleInputChange("companyName", e.target.value)}
                placeholder="e.g., Email Outreach Company"
                className="transition-all duration-300 focus:shadow-glow"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="primaryContactName" className="text-sm font-medium">Primary contact full name *</Label>
              <Input
                id="primaryContactName"
                value={formData.primaryContactName}
                onChange={(e) => handleInputChange("primaryContactName", e.target.value)}
                placeholder="e.g., Jane Doe"
                className="transition-all duration-300 focus:shadow-glow"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="primaryContactTitle" className="text-sm font-medium">Primary contact job title</Label>
              <Input
                id="primaryContactTitle"
                value={formData.primaryContactTitle}
                onChange={(e) => handleInputChange("primaryContactTitle", e.target.value)}
                placeholder="e.g., Head of Growth, CEO"
                className="transition-all duration-300 focus:shadow-glow"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <Target className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Goals & Experience</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="leadGoals" className="text-sm font-medium">What are you hoping to accomplish with the leads we generate for you? *</Label>
              <Textarea
                id="leadGoals"
                value={formData.leadGoals}
                onChange={(e) => handleInputChange("leadGoals", e.target.value)}
                placeholder="e.g., Book 30 qualified meetings per month; grow pipeline by $200k"
                className="min-h-[120px] transition-all duration-300 focus:shadow-glow"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="coldEmailExperience" className="text-sm font-medium">Have you tried cold email before? Share highlights/lowlights or reasons why not.</Label>
              <Textarea
                id="coldEmailExperience"
                value={formData.coldEmailExperience}
                onChange={(e) => handleInputChange("coldEmailExperience", e.target.value)}
                placeholder="e.g., Tried in-house, low reply rates; concerned about deliverability"
                className="min-h-[120px] transition-all duration-300 focus:shadow-glow"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <BriefcaseBusiness className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Business Details</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="uniqueValue" className="text-sm font-medium">What different or unique value does your product offer? *</Label>
              <Textarea id="uniqueValue" value={formData.uniqueValue} onChange={(e) => handleInputChange("uniqueValue", e.target.value)} placeholder="e.g., Exclusive datasets; proprietary enrichment; performance-based pricing" className="min-h-[120px] transition-all duration-300 focus:shadow-glow" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="existingSolutions" className="text-sm font-medium">How do people try to solve this problem without your product?</Label>
              <Textarea id="existingSolutions" value={formData.existingSolutions} onChange={(e) => handleInputChange("existingSolutions", e.target.value)} placeholder="e.g., List vendors, LinkedIn scraping, paid ads" className="min-h-[120px] transition-all duration-300 focus:shadow-glow" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="socialProof" className="text-sm font-medium">Which noteworthy clients could we mention as social proof? (3 if possible)</Label>
              <Textarea id="socialProof" value={formData.socialProof} onChange={(e) => handleInputChange("socialProof", e.target.value)} placeholder="e.g., Nike; NASA; Netflix" className="min-h-[120px] transition-all duration-300 focus:shadow-glow" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="relevanceToPains" className="text-sm font-medium">How is your offering uniquely relevant to specific pains?</Label>
              <Textarea id="relevanceToPains" value={formData.relevanceToPains} onChange={(e) => handleInputChange("relevanceToPains", e.target.value)} placeholder="e.g., Reduces SDR ramp 60%; improves reply rates 3x" className="min-h-[120px] transition-all duration-300 focus:shadow-glow" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="transformationStatement" className="text-sm font-medium">Complete: we turn x into y (e.g., we turn A.I. into profit)</Label>
              <Textarea id="transformationStatement" value={formData.transformationStatement} onChange={(e) => handleInputChange("transformationStatement", e.target.value)} placeholder="e.g., We turn cold emails into booked meetings" className="min-h-[120px] transition-all duration-300 focus:shadow-glow" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="productsAndPricing" className="text-sm font-medium">What products and price points do you offer?</Label>
              <Textarea id="productsAndPricing" value={formData.productsAndPricing} onChange={(e) => handleInputChange("productsAndPricing", e.target.value)} placeholder="e.g., Starter $1k/mo; Growth $3k/mo; Enterprise custom" className="min-h-[120px] transition-all duration-300 focus:shadow-glow" />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <ListChecks className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Lead Requirements</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="expectedLeadsPerMonth" className="text-sm font-medium">How many leads do you expect per month? *</Label>
              <Input id="expectedLeadsPerMonth" value={formData.expectedLeadsPerMonth} onChange={(e) => handleInputChange("expectedLeadsPerMonth", e.target.value)} placeholder="e.g., 100-200 leads" className="transition-all duration-300 focus:shadow-glow" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="leadStatusDescription" className="text-sm font-medium">Regarding leads, which describes you best?</Label>
              <Textarea id="leadStatusDescription" value={formData.leadStatusDescription} onChange={(e) => handleInputChange("leadStatusDescription", e.target.value)} placeholder="e.g., Leads + meetings; meetings only; top-of-funnel only" className="min-h-[100px] transition-all duration-300 focus:shadow-glow" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetCompanySizes" className="text-sm font-medium">Which size companies do you want to reach out to? *</Label>
              <Textarea id="targetCompanySizes" value={formData.targetCompanySizes} onChange={(e) => handleInputChange("targetCompanySizes", e.target.value)} placeholder="e.g., 11–50; 51–200; 201–500 employees" className="min-h-[100px] transition-all duration-300 focus:shadow-glow" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetJobTitles" className="text-sm font-medium">Which job titles do you want to reach out to?</Label>
              <Textarea id="targetJobTitles" value={formData.targetJobTitles} onChange={(e) => handleInputChange("targetJobTitles", e.target.value)} placeholder="e.g., C‑Suite; VP Sales; Talent Acquisition; RevOps" className="min-h-[100px] transition-all duration-300 focus:shadow-glow" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetIndustries" className="text-sm font-medium">What industries would you like to reach out to?</Label>
              <Textarea id="targetIndustries" value={formData.targetIndustries} onChange={(e) => handleInputChange("targetIndustries", e.target.value)} placeholder="e.g., SaaS; Healthcare; Fintech; Manufacturing" className="min-h-[100px] transition-all duration-300 focus:shadow-glow" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="negativeTargeting" className="text-sm font-medium">To be Negatively Target</Label>
              <Textarea id="negativeTargeting" value={formData.negativeTargeting} onChange={(e) => handleInputChange("negativeTargeting", e.target.value)} placeholder="e.g., Agencies; competitors; companies under 10 employees" className="min-h-[100px] transition-all duration-300 focus:shadow-glow" />
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <Inbox className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Communication & Setup</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dncListInfo" className="text-sm font-medium">Can you email us a Do Not Contact list?</Label>
              <Textarea id="dncListInfo" value={formData.dncListInfo} onChange={(e) => handleInputChange("dncListInfo", e.target.value)} placeholder="e.g., Will email a CSV to nick@eocworks.com" className="min-h-[80px] transition-all duration-300 focus:shadow-glow" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weeklyReportEmails" className="text-sm font-medium">Weekly reports should go to which emails? *</Label>
              <Textarea id="weeklyReportEmails" value={formData.weeklyReportEmails} onChange={(e) => handleInputChange("weeklyReportEmails", e.target.value)} placeholder="e.g., ops@company.com; growth@company.com" className="min-h-[80px] transition-all duration-300 focus:shadow-glow" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="leadForwardingEmails" className="text-sm font-medium">Lead/meeting forwards should go to which emails? *</Label>
              <Textarea id="leadForwardingEmails" value={formData.leadForwardingEmails} onChange={(e) => handleInputChange("leadForwardingEmails", e.target.value)} placeholder="e.g., sales@company.com; founder@company.com" className="min-h-[80px] transition-all duration-300 focus:shadow-glow" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="schedulingLink" className="text-sm font-medium">Scheduling software link (Calendly, HubSpot, etc.)</Label>
              <Input id="schedulingLink" value={formData.schedulingLink} onChange={(e) => handleInputChange("schedulingLink", e.target.value)} placeholder="e.g., https://calendly.com/yourteam/demo" className="transition-all duration-300 focus:shadow-glow" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="caseStudy" className="text-sm font-medium">Case study</Label>
              <Textarea id="caseStudy" value={formData.caseStudy} onChange={(e) => handleInputChange("caseStudy", e.target.value)} placeholder="e.g., Q2 campaign: 43% uplift in meetings, 3x reply rate" className="min-h-[100px] transition-all duration-300 focus:shadow-glow" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="updates" className="text-sm font-medium">Updates</Label>
              <Textarea id="updates" value={formData.updates} onChange={(e) => handleInputChange("updates", e.target.value)} placeholder="e.g., Prefer weekly sync on Fridays; share drafts before launch" className="min-h-[100px] transition-all duration-300 focus:shadow-glow" />
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <FileWarning className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Additional information</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="additionalInfo" className="text-sm font-medium">Is there anything else we should know? Any questions?</Label>
              <Textarea id="additionalInfo" value={formData.additionalInfo} onChange={(e) => handleInputChange("additionalInfo", e.target.value)} placeholder="e.g., Compliance requirements, special targeting instructions" className="min-h-[120px] transition-all duration-300 focus:shadow-glow" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="additionalNotes" className="text-sm font-medium">Additional notes</Label>
              <Textarea id="additionalNotes" value={formData.additionalNotes} onChange={(e) => handleInputChange("additionalNotes", e.target.value)} placeholder="Anything else to share" className="min-h-[120px] transition-all duration-300 focus:shadow-glow" />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (isSuccess) {
    return <SuccessPage onReset={() => setIsSuccess(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-bg flex flex-col items-center justify-start pb-10 pt-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_hsl(48_100%_20%_/_0.25),_transparent_55%)]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-primary/20 via-primary/10 to-transparent rounded-full blur-3xl"></div>

      {/* Navbar */}
      <div className="fixed top-0 left-0 right-0 z-20 border-b border-border/50 bg-gradient-card/80 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 h-20 flex items-center">
          <img src="/navbar.png" alt="EMAIL OUTREACH COMPANY" className="h-10 md:h-12 w-auto object-contain" />
        </div>
      </div>

      <div className="w-full max-w-2xl relative z-10">
        <div className="text-center mb-8 animate-slide-up">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-hero bg-clip-text text-transparent">Onboarding Form</h1>
          <p className="text-muted-foreground text-base">Help us understand your business and goals to deliver the best results</p>
        </div>

        <Card className="bg-gradient-card border-border/50 shadow-card backdrop-blur-sm animate-fade-in relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-primary/5"></div>
          <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-primary/12 to-transparent rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <CardTitle className="text-2xl">Tell us about your project</CardTitle>
                <div className="text-sm text-muted-foreground">
                  Step {currentStep} of {totalSteps}
                </div>
              </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-gradient-primary h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit}>
              {renderStep()}

              <div className="flex justify-between mt-8">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="transition-all duration-300 hover:shadow-glow"
                >
                  Previous
                </Button>

                {currentStep < totalSteps ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    disabled={!isStepValid()}
                    className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                  >
                    Next
                    <Zap className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Project"}
                    <Sparkles className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
          </div>
         </Card>

        <div className="text-center mt-6 text-sm text-muted-foreground animate-fade-in">
          <p>🔒 Your information is secure and will only be used to contact you about your project.</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectRequirementForm;
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";
import { Building2, Sparkles, Users, Target, Zap, Smartphone, Shield, AlertTriangle, Settings } from "lucide-react";
import GoogleSheetsConfig, { GoogleSheetsConfig as GoogleSheetsConfigType } from "./GoogleSheetsConfig";
import { GoogleSheetsService } from "@/lib/googleSheets";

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

const ProjectRequirementForm = () => {
  const [formData, setFormData] = useState<FormData>({
    companyName: "",
    productDescription: "",
    targetUsers: "",
    problemSolution: "",
    essentialFeatures: "",
    designPreferences: "",
    platformPriority: "",
    userRoles: "",
    integrations: "",
    fileHandling: "",
    securityConcerns: "",
    biggestConcern: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showConfig, setShowConfig] = useState(false);
  const [googleSheetsConfig, setGoogleSheetsConfig] = useState<GoogleSheetsConfigType | null>(null);
  const totalSteps = 4;

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const submitToGoogleSheets = async (data: FormData) => {
    if (!googleSheetsConfig) {
      throw new Error("Google Sheets configuration is required. Please configure your Google Sheets settings first.");
    }

    try {
      const googleSheetsService = new GoogleSheetsService(googleSheetsConfig);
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
      await submitToGoogleSheets(formData);
      
      toast({
        title: "Success! 🎉",
        description: "Your project requirements have been submitted successfully. We'll be in touch soon!",
      });

      // Reset form
      setFormData({
        companyName: "",
        productDescription: "",
        targetUsers: "",
        problemSolution: "",
        essentialFeatures: "",
        designPreferences: "",
        platformPriority: "",
        userRoles: "",
        integrations: "",
        fileHandling: "",
        securityConcerns: "",
        biggestConcern: "",
      });
      setCurrentStep(1);
    } catch (error) {
      toast({
        title: "Error",
        description: "There was an issue submitting your form. Please try again.",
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
        return formData.companyName && formData.productDescription && formData.targetUsers;
      case 2:
        return formData.problemSolution && formData.essentialFeatures;
      case 3:
        return formData.platformPriority && formData.userRoles;
      case 4:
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
              <Building2 className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Company & Product Overview</h3>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="companyName" className="text-sm font-medium">
                What is your company or product name? *
              </Label>
              <Input
                id="companyName"
                value={formData.companyName}
                onChange={(e) => handleInputChange("companyName", e.target.value)}
                placeholder="e.g., TechCorp, MyAwesomeApp"
                className="transition-all duration-300 focus:shadow-glow"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="productDescription" className="text-sm font-medium">
                Describe your product or idea in 1–2 sentences. *
              </Label>
              <Textarea
                id="productDescription"
                value={formData.productDescription}
                onChange={(e) => handleInputChange("productDescription", e.target.value)}
                placeholder="A revolutionary platform that connects..."
                className="min-h-[100px] transition-all duration-300 focus:shadow-glow"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetUsers" className="text-sm font-medium">
                Who are your target users or customers? *
              </Label>
              <Textarea
                id="targetUsers"
                value={formData.targetUsers}
                onChange={(e) => handleInputChange("targetUsers", e.target.value)}
                placeholder="Small business owners, freelancers, students..."
                className="min-h-[80px] transition-all duration-300 focus:shadow-glow"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <Target className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Problem & Features</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="problemSolution" className="text-sm font-medium">
                What problem does your product solve for those users? *
              </Label>
              <Textarea
                id="problemSolution"
                value={formData.problemSolution}
                onChange={(e) => handleInputChange("problemSolution", e.target.value)}
                placeholder="Currently, users struggle with..."
                className="min-h-[100px] transition-all duration-300 focus:shadow-glow"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="essentialFeatures" className="text-sm font-medium">
                List the top 3 features you believe are essential. *
              </Label>
              <Textarea
                id="essentialFeatures"
                value={formData.essentialFeatures}
                onChange={(e) => handleInputChange("essentialFeatures", e.target.value)}
                placeholder="1. User authentication and profiles&#10;2. Real-time messaging&#10;3. File sharing capabilities"
                className="min-h-[120px] transition-all duration-300 focus:shadow-glow"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="designPreferences" className="text-sm font-medium">
                Do you have any wireframes, mockups, or design preferences?
              </Label>
              <Textarea
                id="designPreferences"
                value={formData.designPreferences}
                onChange={(e) => handleInputChange("designPreferences", e.target.value)}
                placeholder="I like the design of websites like... / I have wireframes at... / Modern, minimalist style preferred"
                className="min-h-[80px] transition-all duration-300 focus:shadow-glow"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <Smartphone className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Platform & Users</h3>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">
                Should the platform prioritize mobile, desktop, or both? *
              </Label>
              <Select 
                value={formData.platformPriority} 
                onValueChange={(value) => handleInputChange("platformPriority", value)}
              >
                <SelectTrigger className="transition-all duration-300 focus:shadow-glow">
                  <SelectValue placeholder="Select platform priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mobile">Mobile First</SelectItem>
                  <SelectItem value="desktop">Desktop First</SelectItem>
                  <SelectItem value="both">Both Equally</SelectItem>
                  <SelectItem value="responsive">Responsive (adapts to both)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="userRoles" className="text-sm font-medium">
                What user roles will your product have? *
              </Label>
              <Input
                id="userRoles"
                value={formData.userRoles}
                onChange={(e) => handleInputChange("userRoles", e.target.value)}
                placeholder="e.g., admin, customer, manager, guest"
                className="transition-all duration-300 focus:shadow-glow"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="integrations" className="text-sm font-medium">
                Will your product need to integrate with any tools or services?
              </Label>
              <Textarea
                id="integrations"
                value={formData.integrations}
                onChange={(e) => handleInputChange("integrations", e.target.value)}
                placeholder="e.g., payment processors (Stripe), email services (SendGrid), analytics (Google Analytics), CRM systems"
                className="min-h-[80px] transition-all duration-300 focus:shadow-glow"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fileHandling" className="text-sm font-medium">
                Will users need to upload/download files or view reports/dashboards?
              </Label>
              <Textarea
                id="fileHandling"
                value={formData.fileHandling}
                onChange={(e) => handleInputChange("fileHandling", e.target.value)}
                placeholder="Yes, users need to upload documents, images... / No file handling needed / Dashboard with charts and reports required"
                className="min-h-[80px] transition-all duration-300 focus:shadow-glow"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold">Security & Concerns</h3>
            </div>

            <div className="space-y-2">
              <Label htmlFor="securityConcerns" className="text-sm font-medium">
                Do you have any specific security or privacy concerns?
              </Label>
              <Textarea
                id="securityConcerns"
                value={formData.securityConcerns}
                onChange={(e) => handleInputChange("securityConcerns", e.target.value)}
                placeholder="e.g., GDPR compliance required, two-factor authentication, data encryption, user privacy protection"
                className="min-h-[100px] transition-all duration-300 focus:shadow-glow"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="biggestConcern" className="text-sm font-medium">
                What is your biggest concern or risk you foresee with this project?
              </Label>
              <Textarea
                id="biggestConcern"
                value={formData.biggestConcern}
                onChange={(e) => handleInputChange("biggestConcern", e.target.value)}
                placeholder="e.g., timeline constraints, budget limitations, technical complexity, user adoption, scalability"
                className="min-h-[100px] transition-all duration-300 focus:shadow-glow"
              />
            </div>

            <div className="bg-gradient-card border border-border rounded-lg p-6 mt-8">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent" />
                Review Your Information
              </h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p><strong>Company:</strong> {formData.companyName}</p>
                <p><strong>Product:</strong> {formData.productDescription.substring(0, 100)}...</p>
                <p><strong>Platform:</strong> {formData.platformPriority}</p>
                <p><strong>User Roles:</strong> {formData.userRoles}</p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8 animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-gradient-primary text-white px-6 py-2 rounded-full text-sm font-medium mb-4 animate-glow-pulse">
            <Building2 className="h-4 w-4" />
            buildin2
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Project Requirements Form
          </h1>
          <p className="text-muted-foreground text-lg">
            Help us understand your vision and build something amazing together
          </p>
        </div>

        {showConfig ? (
          <GoogleSheetsConfig
            onConfigSave={(config) => {
              setGoogleSheetsConfig(config);
              setShowConfig(false);
            }}
            currentConfig={googleSheetsConfig || undefined}
          />
        ) : (
          <Card className="bg-gradient-card border-border shadow-elegant animate-fade-in">
            <CardHeader>
              <div className="flex items-center justify-between mb-4">
                <CardTitle className="text-2xl">Tell us about your project</CardTitle>
                <div className="flex items-center gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowConfig(true)}
                    className="transition-all duration-300 hover:shadow-glow"
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Google Sheets
                  </Button>
                  <div className="text-sm text-muted-foreground">
                    Step {currentStep} of {totalSteps}
                  </div>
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
                    disabled={isSubmitting || !googleSheetsConfig}
                    className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Project"}
                    <Sparkles className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
         </Card>
        )}

        <div className="text-center mt-6 text-sm text-muted-foreground animate-fade-in">
          <p>🔒 Your information is secure and will only be used to contact you about your project.</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectRequirementForm;
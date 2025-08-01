import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Settings, Key, FileSpreadsheet } from "lucide-react";

interface GoogleSheetsConfigProps {
  onConfigSave: (config: GoogleSheetsConfig) => void;
  currentConfig?: GoogleSheetsConfig;
}

export interface GoogleSheetsConfig {
  clientId: string;
  clientSecret: string;
  spreadsheetId: string;
  sheetName: string;
}

const GoogleSheetsConfig = ({ onConfigSave, currentConfig }: GoogleSheetsConfigProps) => {
  const [config, setConfig] = useState<GoogleSheetsConfig>({
    clientId: currentConfig?.clientId || "",
    clientSecret: currentConfig?.clientSecret || "",
    spreadsheetId: currentConfig?.spreadsheetId || "",
    sheetName: currentConfig?.sheetName || "Sheet1",
  });

  const handleSave = () => {
    if (!config.clientId || !config.clientSecret || !config.spreadsheetId) {
      toast({
        title: "Missing Configuration",
        description: "Please fill in all required fields (Client ID, Client Secret, and Spreadsheet ID)",
        variant: "destructive",
      });
      return;
    }

    onConfigSave(config);
    toast({
      title: "Configuration Saved",
      description: "Google Sheets integration has been configured successfully.",
    });
  };

  const handleInputChange = (field: keyof GoogleSheetsConfig, value: string) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="bg-gradient-card border-border shadow-elegant">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-primary" />
          Google Sheets Configuration
        </CardTitle>
        <CardDescription>
          Configure your Google Sheets API credentials to save form submissions directly to your spreadsheet.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="clientId" className="text-sm font-medium flex items-center gap-2">
            <Key className="h-4 w-4" />
            Google OAuth Client ID *
          </Label>
          <Input
            id="clientId"
            type="text"
            value={config.clientId}
            onChange={(e) => handleInputChange("clientId", e.target.value)}
            placeholder="your-client-id.googleusercontent.com"
            className="transition-all duration-300 focus:shadow-glow"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="clientSecret" className="text-sm font-medium flex items-center gap-2">
            <Key className="h-4 w-4" />
            Google OAuth Client Secret *
          </Label>
          <Input
            id="clientSecret"
            type="password"
            value={config.clientSecret}
            onChange={(e) => handleInputChange("clientSecret", e.target.value)}
            placeholder="Your client secret"
            className="transition-all duration-300 focus:shadow-glow"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="spreadsheetId" className="text-sm font-medium flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4" />
            Google Spreadsheet ID *
          </Label>
          <Input
            id="spreadsheetId"
            type="text"
            value={config.spreadsheetId}
            onChange={(e) => handleInputChange("spreadsheetId", e.target.value)}
            placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
            className="transition-all duration-300 focus:shadow-glow"
          />
          <p className="text-xs text-muted-foreground">
            Found in your Google Sheets URL: docs.google.com/spreadsheets/d/<strong>[SPREADSHEET_ID]</strong>/edit
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="sheetName" className="text-sm font-medium">
            Sheet Name
          </Label>
          <Input
            id="sheetName"
            type="text"
            value={config.sheetName}
            onChange={(e) => handleInputChange("sheetName", e.target.value)}
            placeholder="Sheet1"
            className="transition-all duration-300 focus:shadow-glow"
          />
        </div>

        <div className="bg-muted/50 rounded-lg p-4 mt-6">
          <h4 className="font-medium mb-2">Setup Instructions:</h4>
          <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Go to Google Cloud Console and create a new project</li>
            <li>Enable the Google Sheets API</li>
            <li>Create OAuth 2.0 credentials (Web application)</li>
            <li>Add your domain to authorized origins</li>
            <li>Copy the Client ID and Client Secret here</li>
            <li>Create a Google Sheet and copy its ID from the URL</li>
          </ol>
        </div>

        <Button 
          onClick={handleSave}
          className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
        >
          Save Configuration
        </Button>
      </CardContent>
    </Card>
  );
};

export default GoogleSheetsConfig;
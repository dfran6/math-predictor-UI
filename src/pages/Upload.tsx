import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { uploadData } from "@/lib/api";
import { toast } from "sonner";
import { Upload as UploadIcon, FileText, Loader2 } from "lucide-react";

const Upload = () => {
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadedFile, setUploadedFile] = useState<{
    filename: string;
    timestamp: string;
  } | null>(() => {
    const stored = localStorage.getItem("uploadedFile");
    return stored ? JSON.parse(stored) : null;
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select a file first");
      return;
    }

    setLoading(true);
    
    try {
      const result = await uploadData(file);
      const uploadInfo = {
        filename: result.filename,
        timestamp: new Date().toISOString(),
      };
      setUploadedFile(uploadInfo);
      localStorage.setItem("uploadedFile", JSON.stringify(uploadInfo));
      toast.success(result.message);
      setFile(null);
    } catch (error) {
      toast.error("Failed to upload file. Make sure the backend is running.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Data Upload</h1>
        <p className="text-muted-foreground mt-1">
          Upload CSV files containing historical match data for backtesting
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upload Dataset</CardTitle>
            <CardDescription>
              Select a CSV file with match statistics and outcomes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="file">CSV File</Label>
              <Input
                id="file"
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                disabled={loading}
              />
            </div>
            
            {file && (
              <div className="flex items-center space-x-2 p-3 bg-muted rounded-md">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm">{file.name}</span>
                <span className="text-xs text-muted-foreground ml-auto">
                  {(file.size / 1024).toFixed(2)} KB
                </span>
              </div>
            )}

            <Button
              onClick={handleUpload}
              disabled={!file || loading}
              className="w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <UploadIcon className="mr-2 h-4 w-4" />
                  Upload File
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>CSV Format Requirements</CardTitle>
            <CardDescription>Expected columns in your dataset</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">Your CSV file should include:</p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>home_goals_avg</li>
                <li>away_goals_avg</li>
                <li>home_win_rate</li>
                <li>away_win_rate</li>
                <li>odds_home</li>
                <li>odds_draw</li>
                <li>odds_away</li>
                <li>outcome (1=home win, 0=draw/away)</li>
              </ul>
              <div className="mt-4 p-3 bg-muted rounded-md">
                <p className="text-xs font-mono">
                  home_goals_avg,away_goals_avg,home_win_rate,away_win_rate,odds_home,odds_draw,odds_away,outcome
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {uploadedFile && (
        <Card>
          <CardHeader>
            <CardTitle>Last Uploaded Dataset</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-medium">{uploadedFile.filename}</p>
                  <p className="text-sm text-muted-foreground">
                    Uploaded on {new Date(uploadedFile.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Upload;

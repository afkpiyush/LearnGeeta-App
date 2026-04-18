import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  CheckCircle2, 
  XCircle, 
  Loader2, 
  Database,
  AlertCircle,
  ExternalLink,
  Copy,
  Check
} from "lucide-react";
import { projectId } from "../../utils/supabase/info";

export function SetupVerificationScreen() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  const verifySetup = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-b18c63bb/verify-setup`
      );
      const data = await response.json();
      setResult(data);
      
      // If tables exist, also get stats
      if (data.tablesExist) {
        const statsResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-b18c63bb/stats`
        );
        const statsData = await statsResponse.json();
        setStats(statsData);
      }
    } catch (error) {
      setResult({
        success: false,
        error: error.message,
        message: 'Failed to connect to Supabase'
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const schemaInstructions = `1. Go to https://supabase.com/dashboard/project/${projectId}
2. Click "SQL Editor" in left sidebar
3. Click "New Query" button
4. Copy entire contents of /supabase/schema.sql
5. Paste into SQL Editor
6. Click "Run" (or press Ctrl+Enter)
7. Wait 10-15 seconds
8. Return here and click "Verify Setup" again`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white p-4">
      <div className="max-w-2xl mx-auto space-y-6 pt-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
            <Database className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Supabase Setup Verification
          </h1>
          <p className="text-muted-foreground">
            Check if your LearnGeeta database is ready
          </p>
        </div>

        {/* Connection Info */}
        <Card>
          <CardHeader>
            <CardTitle>Connection Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Project ID</p>
              <div className="flex items-center space-x-2">
                <code className="flex-1 bg-muted px-3 py-2 rounded text-sm font-mono">
                  {projectId}
                </code>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard(projectId)}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Dashboard URL</p>
              <a
                href={`https://supabase.com/dashboard/project/${projectId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-primary hover:underline text-sm"
              >
                Open Supabase Dashboard
                <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </div>
          </CardContent>
        </Card>

        {/* Verify Button */}
        <Button 
          onClick={verifySetup}
          disabled={loading}
          className="w-full"
          size="lg"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Checking...
            </>
          ) : (
            <>
              <Database className="w-4 h-4 mr-2" />
              Verify Setup
            </>
          )}
        </Button>

        {/* Results */}
        {result && (
          <Card className={result.tablesExist ? 'border-green-500' : 'border-orange-500'}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Verification Results</CardTitle>
                {result.tablesExist ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-orange-500" />
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Badge variant={result.connected ? "default" : "destructive"}>
                  {result.connected ? 'Connected' : 'Disconnected'}
                </Badge>
                <Badge variant={result.tablesExist ? "default" : "outline"}>
                  {result.summary || 'Tables Status'}
                </Badge>
              </div>

              <p className={`text-sm ${result.tablesExist ? 'text-green-600' : 'text-orange-600'}`}>
                {result.message}
              </p>

              {/* Table Status */}
              {result.tables && (
                <div>
                  <h4 className="font-medium text-foreground mb-3">Tables Status:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(result.tables).map(([table, exists]) => (
                      <div 
                        key={table}
                        className="flex items-center space-x-2 text-sm"
                      >
                        {exists ? (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )}
                        <span className={exists ? 'text-foreground' : 'text-muted-foreground'}>
                          {table}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Stats */}
              {stats?.success && (
                <div>
                  <h4 className="font-medium text-foreground mb-3">Database Statistics:</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(stats.stats).map(([key, value]) => (
                      <div key={key} className="bg-accent/50 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-foreground">{value as number}</p>
                        <p className="text-xs text-muted-foreground capitalize">{key}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Setup Instructions */}
              {!result.tablesExist && result.instructions && (
                <Card className="bg-orange-50 border-orange-200">
                  <CardHeader>
                    <CardTitle className="text-base">Setup Required</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-foreground">
                      Follow these steps to set up your database:
                    </p>
                    
                    <div className="bg-white rounded-lg p-4">
                      <pre className="text-xs whitespace-pre-wrap font-mono text-foreground">
                        {schemaInstructions}
                      </pre>
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        onClick={() => copyToClipboard(schemaInstructions)}
                        variant="outline"
                        size="sm"
                        className="flex-1"
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Copy Instructions
                      </Button>
                      
                      <Button
                        onClick={() => window.open(`https://supabase.com/dashboard/project/${projectId}/sql/new`, '_blank')}
                        variant="default"
                        size="sm"
                        className="flex-1"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Open SQL Editor
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        )}

        {/* Help Card */}
        <Card className="bg-accent/50">
          <CardContent className="p-4">
            <h4 className="font-medium text-foreground mb-2">Need Help?</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Schema file location: <code className="bg-white px-1 rounded">/supabase/schema.sql</code></li>
              <li>• Make sure you're logged into Supabase</li>
              <li>• The SQL execution takes 10-15 seconds</li>
              <li>• Check browser console for any errors</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

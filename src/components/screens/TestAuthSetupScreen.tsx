import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { CheckCircle2, Loader2, AlertCircle, Copy, ExternalLink } from "lucide-react";

const TEST_PROFILES = [
  { email: "beginner1@test.com", stage: "Beginner", prn: "LG2024001" },
  { email: "regular1@test.com", stage: "Regular", prn: "LG2024011" },
  { email: "dedicated1@test.com", stage: "Dedicated", prn: "LG2024021" },
  { email: "advanced1@test.com", stage: "Advanced", prn: "LG2024031" },
];

interface TestAuthSetupScreenProps {
  onContinue: () => void;
}

export function TestAuthSetupScreen({ onContinue }: TestAuthSetupScreenProps) {
  const [copied, setCopied] = useState(false);

  const copyPassword = () => {
    navigator.clipboard.writeText("Test123!");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white p-4">
      <div className="max-w-2xl mx-auto space-y-6 pt-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            ⚙️ Test Users Setup Required
          </h1>
          <p className="text-muted-foreground">
            Create auth users to enable login for testing
          </p>
        </div>

        {/* Instructions Card */}
        <Card className="border-orange-500">
          <CardHeader>
            <CardTitle>📋 Quick Setup Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-orange-50 rounded-lg p-4">
              <p className="font-medium text-foreground mb-3">
                The seed script created database profiles, but you need to create auth users manually.
              </p>
              <p className="text-sm text-muted-foreground">
                Don't worry - you only need to create 4 profiles to test all stages! 
                (Or create all 40 if you want complete testing)
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-medium text-foreground">For Quick Testing (4 Users):</h3>
              <ol className="space-y-3 text-sm">
                {TEST_PROFILES.map((profile, index) => (
                  <li key={profile.email} className="flex items-start">
                    <span className="font-bold mr-2 text-primary">{index + 1}.</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <code className="bg-muted px-2 py-1 rounded text-xs">
                          {profile.email}
                        </code>
                        <Badge variant="outline" className="text-xs">
                          {profile.stage}
                        </Badge>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t pt-4">
              <h3 className="font-medium text-foreground mb-3">How to Create Auth Users:</h3>
              <div className="space-y-2 text-sm text-foreground">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-primary">A.</span>
                  <div>
                    <p className="font-medium">Open Supabase Dashboard:</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2"
                      onClick={() => window.open('https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/auth/users', '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Open Auth Dashboard
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-2 mt-3">
                  <span className="font-bold text-primary">B.</span>
                  <p>Click <strong>"Add User"</strong> button (top right)</p>
                </div>

                <div className="flex items-start gap-2">
                  <span className="font-bold text-primary">C.</span>
                  <div className="flex-1">
                    <p className="mb-2">For each email, enter:</p>
                    <div className="bg-muted rounded-lg p-3 space-y-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Email:</p>
                        <code className="text-foreground">beginner1@test.com</code>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Password:</p>
                        <div className="flex items-center gap-2">
                          <code className="text-foreground">Test123!</code>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={copyPassword}
                          >
                            {copied ? (
                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Auto Confirm:</p>
                        <code className="text-foreground">✓ Enable (checked)</code>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2 mt-3">
                  <span className="font-bold text-primary">D.</span>
                  <p>Click <strong>"Create User"</strong></p>
                </div>

                <div className="flex items-start gap-2">
                  <span className="font-bold text-primary">E.</span>
                  <p>Repeat for other emails (at least 4 for quick test)</p>
                </div>
              </div>
            </div>

            <div className="bg-accent/50 rounded-lg p-4 mt-4">
              <h4 className="font-medium text-foreground mb-2">💡 Pro Tip</h4>
              <p className="text-sm text-muted-foreground">
                Create just these 4 emails first to test each learning stage:
              </p>
              <ul className="text-sm text-foreground mt-2 space-y-1">
                <li>• <code className="bg-white px-1 rounded">beginner1@test.com</code> - New user experience</li>
                <li>• <code className="bg-white px-1 rounded">regular1@test.com</code> - Active user</li>
                <li>• <code className="bg-white px-1 rounded">dedicated1@test.com</code> - Power user</li>
                <li>• <code className="bg-white px-1 rounded">advanced1@test.com</code> - Expert user</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-2">
                You can always create more later!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={() => window.open('https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/auth/users', '_blank')}
            className="w-full"
            size="lg"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Open Supabase Auth Dashboard
          </Button>

          <Button
            onClick={onContinue}
            variant="outline"
            className="w-full"
            size="lg"
          >
            I've Created Auth Users - Continue to Login
          </Button>
        </div>

        {/* Help Card */}
        <Card className="bg-accent/50">
          <CardContent className="p-4">
            <h4 className="font-medium text-foreground mb-2">❓ Need Help?</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Make sure "Auto Confirm User" is checked</li>
              <li>• Password must be: <code className="bg-white px-1 rounded">Test123!</code> (case-sensitive)</li>
              <li>• Email must match exactly (e.g., beginner1@test.com)</li>
              <li>• You can create 4 users or all 40 - your choice!</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

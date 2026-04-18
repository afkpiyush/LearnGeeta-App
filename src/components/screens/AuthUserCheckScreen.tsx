import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { CheckCircle2, XCircle, Loader2, AlertCircle, ExternalLink, Copy, Check } from "lucide-react";
import { supabase } from "../../utils/supabase/client";

interface AuthUserCheckScreenProps {
  onContinue: () => void;
}

const TEST_EMAILS = [
  { email: "beginner1@test.com", stage: "Beginner", prn: "LG2024001" },
  { email: "regular1@test.com", stage: "Regular", prn: "LG2024011" },
  { email: "dedicated1@test.com", stage: "Dedicated", prn: "LG2024021" },
  { email: "advanced1@test.com", stage: "Advanced", prn: "LG2024031" },
];

export function AuthUserCheckScreen({ onContinue }: AuthUserCheckScreenProps) {
  const [checking, setChecking] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [copied, setCopied] = useState(false);

  const checkAuthUsers = async () => {
    setChecking(true);
    const checkResults = [];

    for (const testUser of TEST_EMAILS) {
      try {
        // Try to login with the test credentials
        const { data, error } = await supabase.auth.signInWithPassword({
          email: testUser.email,
          password: "Test123!",
        });

        if (error) {
          // Check if it's an invalid credentials error (user doesn't exist or wrong password)
          const exists = error.message.includes('Invalid login credentials') ? false : false;
          checkResults.push({
            ...testUser,
            exists,
            error: error.message,
          });
        } else if (data.user) {
          // Successfully logged in - user exists!
          checkResults.push({
            ...testUser,
            exists: true,
          });
          // Sign out immediately after successful check
          await supabase.auth.signOut();
        } else {
          checkResults.push({
            ...testUser,
            exists: false,
            error: "Unknown error",
          });
        }
      } catch (err: any) {
        // Catch any other errors (network, etc.)
        checkResults.push({
          ...testUser,
          exists: false,
          error: err.message || "Connection error",
        });
      }
      
      // Small delay between checks to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    setResults(checkResults);
    setChecking(false);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText("Test123!");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const authUsersExist = results.length > 0 && results.some(r => r.exists);
  const allAuthUsersExist = results.length > 0 && results.every(r => r.exists);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white p-4">
      <div className="max-w-2xl mx-auto space-y-6 pt-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Auth Users Setup Check
          </h1>
          <p className="text-muted-foreground">
            Let's verify your Supabase Auth users are created
          </p>
        </div>

        {/* Explanation Card */}
        <Card className="border-orange-500">
          <CardHeader>
            <CardTitle className="text-base">Why am I seeing this?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <p className="text-sm text-foreground mb-2">
                <strong>The Error:</strong> "Invalid login credentials"
              </p>
              <p className="text-sm text-muted-foreground">
                This means the <strong>Supabase Auth user doesn't exist yet</strong>.
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <p className="font-medium text-foreground">What happened:</p>
              <ol className="list-decimal list-inside space-y-1 text-muted-foreground ml-2">
                <li>Seed script created database records ✅</li>
                <li>It created users in <code className="bg-white px-1 rounded">users</code> table ✅</li>
                <li>It created profiles in <code className="bg-white px-1 rounded">profiles</code> table ✅</li>
                <li><strong>But Auth users are separate!</strong> ❌</li>
              </ol>
            </div>

            <div className="bg-accent rounded-lg p-3 border border-primary/20">
              <p className="text-sm font-medium text-foreground mb-1">
                Two Different Systems:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>📊 <strong>Database Tables</strong> (users, profiles) - Created by seed ✅</li>
                <li>🔐 <strong>Supabase Auth</strong> (login system) - You must create manually ⏳</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Check Button */}
        <Button 
          onClick={checkAuthUsers}
          disabled={checking}
          className="w-full"
          size="lg"
        >
          {checking ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Checking Auth Users...
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Check Which Auth Users Exist
            </>
          )}
        </Button>

        {/* Results */}
        {results.length > 0 && (
          <Card className={allAuthUsersExist ? 'border-green-500' : 'border-orange-500'}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Check Results</CardTitle>
                {allAuthUsersExist ? (
                  <Badge className="bg-green-500">All Ready!</Badge>
                ) : (
                  <Badge variant="outline" className="border-orange-500 text-orange-600">
                    {results.filter(r => r.exists).length}/{results.length} Created
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {results.map((result) => (
                <div
                  key={result.email}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    result.exists ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {result.exists ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-orange-600" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">{result.email}</p>
                      <p className="text-xs text-muted-foreground">
                        {result.stage} • {result.prn}
                      </p>
                    </div>
                  </div>
                  <Badge variant={result.exists ? "default" : "outline"}>
                    {result.exists ? "Exists ✓" : "Missing"}
                  </Badge>
                </div>
              ))}

              {!allAuthUsersExist && (
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm font-medium text-foreground mb-2">
                    ⚠️ You need to create the missing auth users
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Follow the instructions below to create them in Supabase Dashboard
                  </p>
                </div>
              )}

              {allAuthUsersExist && (
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm font-medium text-green-600 mb-2">
                    ✅ Perfect! All auth users are ready
                  </p>
                  <Button onClick={onContinue} className="w-full" size="sm">
                    Continue to Login
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Instructions */}
        {results.length > 0 && !allAuthUsersExist && (
          <Card className="bg-accent/50">
            <CardHeader>
              <CardTitle className="text-base">How to Create Auth Users</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-medium text-foreground mb-2">Step 1: Open Supabase</p>
                  <Button
                    onClick={() => window.open('https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/auth/users', '_blank')}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open Supabase Auth Dashboard
                  </Button>
                </div>

                <div>
                  <p className="font-medium text-foreground mb-2">Step 2: For each missing user</p>
                  <div className="bg-white rounded-lg p-4 space-y-3 border">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Click "Add User" button</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Email:</p>
                      <code className="text-xs bg-muted px-2 py-1 rounded block">
                        {results.find(r => !r.exists)?.email || "beginner1@test.com"}
                      </code>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Password:</p>
                      <div className="flex items-center gap-2">
                        <code className="text-xs bg-muted px-2 py-1 rounded flex-1">Test123!</code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={copyPassword}
                        >
                          {copied ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                    <div className="bg-orange-50 rounded p-2 border border-orange-200">
                      <p className="text-xs font-medium text-orange-800">
                        ⚠️ IMPORTANT: Check "Auto Confirm User"
                      </p>
                      <p className="text-xs text-orange-600 mt-1">
                        Without this, email verification is required (not configured yet)
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-foreground mb-2">Step 3: Verify</p>
                  <Button
                    onClick={checkAuthUsers}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    Re-check Auth Users
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Start Guide */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Create (Recommended)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="text-muted-foreground">
              Create just these 4 users to test all stages:
            </p>
            
            {TEST_EMAILS.map((user, index) => (
              <div key={user.email} className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium text-foreground">{index + 1}. {user.stage}</p>
                  <Badge variant="outline" className="text-xs">{user.prn}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Email: <code className="bg-white px-1 rounded">{user.email}</code>
                </p>
                <p className="text-xs text-muted-foreground">
                  Password: <code className="bg-white px-1 rounded">Test123!</code>
                </p>
              </div>
            ))}

            <div className="bg-accent rounded-lg p-3 border border-primary/20 mt-4">
              <p className="text-xs font-medium text-foreground">
                💡 After creating these 4, you can login and test different user states!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Skip Option */}
        <Button 
          onClick={onContinue}
          variant="ghost"
          className="w-full"
        >
          I'll create them later - Continue anyway
        </Button>
      </div>
    </div>
  );
}

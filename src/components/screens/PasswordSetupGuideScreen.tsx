import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  AlertCircle, 
  ExternalLink, 
  Copy, 
  Check, 
  ChevronRight, 
  User,
  Key,
  CheckCircle,
  XCircle,
  Info
} from "lucide-react";

interface PasswordSetupGuideScreenProps {
  onContinue: () => void;
}

const TEST_USERS = [
  { 
    email: "beginner1@test.com", 
    password: "Test123!",
    name: "Arjun Patel",
    stage: "Beginner", 
    prn: "LG2024001",
  },
  { 
    email: "regular1@test.com", 
    password: "Test123!",
    name: "Meera Gupta",
    stage: "Regular", 
    prn: "LG2024011",
  },
  { 
    email: "dedicated1@test.com", 
    password: "Test123!",
    name: "Lakshmi Krishnan",
    stage: "Dedicated", 
    prn: "LG2024021",
  },
  { 
    email: "advanced1@test.com", 
    password: "Test123!",
    name: "Swami Krishna Das",
    stage: "Advanced", 
    prn: "LG2024031",
  },
];

export function PasswordSetupGuideScreen({ onContinue }: PasswordSetupGuideScreenProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-2xl mx-auto p-4 space-y-6 pb-24">
        {/* Header */}
        <div className="text-center pt-8 pb-4">
          <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
            <Key className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            How to Set Passwords in Supabase
          </h1>
          <p className="text-muted-foreground">
            Passwords must be set through Supabase Dashboard (not SQL)
          </p>
        </div>

        {/* Critical Info */}
        <Card className="border-orange-500 bg-orange-50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              Important: Passwords Cannot Be Set via SQL
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">SQL Won't Work</p>
                  <p className="text-muted-foreground text-xs">
                    Supabase Auth is separate from database tables
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">UPDATE Commands Won't Work</p>
                  <p className="text-muted-foreground text-xs">
                    auth.users table is read-only from SQL
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Supabase Dashboard is the Way</p>
                  <p className="text-muted-foreground text-xs">
                    Use the UI to create users with passwords
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Why This Happens */}
        <Card className="bg-accent/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              Why You're Seeing "Invalid Login Credentials"
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="space-y-2">
              <p className="text-foreground">
                Your seed script created:
              </p>
              <ul className="space-y-1 text-muted-foreground ml-6">
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-green-600" />
                  Database user records in <code className="text-xs bg-white px-1 rounded">users</code> table
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-green-600" />
                  Profile data in <code className="text-xs bg-white px-1 rounded">profiles</code> table
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-green-600" />
                  XP, streaks, badges, etc.
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-foreground">
                But it did NOT create:
              </p>
              <ul className="space-y-1 text-muted-foreground ml-6">
                <li className="flex items-center gap-2">
                  <XCircle className="w-3 h-3 text-red-500" />
                  Auth users with login credentials
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="w-3 h-3 text-red-500" />
                  Passwords for those emails
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-3 border border-primary/20">
              <p className="text-xs font-medium text-foreground mb-1">
                The Fix:
              </p>
              <p className="text-xs text-muted-foreground">
                Manually create auth users in Supabase Dashboard with passwords. This links the database records to login credentials.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Step-by-Step Visual Guide */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Visual Step-by-Step Guide</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1 */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0 text-sm">
                  1
                </div>
                <div className="flex-1 space-y-2">
                  <p className="font-medium text-foreground">Open Supabase Authentication</p>
                  <Button
                    onClick={() => window.open('https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/auth/users', '_blank')}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open Supabase Auth Dashboard
                  </Button>
                  <div className="bg-muted/50 rounded-lg p-3 border text-xs space-y-1">
                    <p className="font-medium text-foreground">What you'll see:</p>
                    <p className="text-muted-foreground">• Left sidebar: "Authentication" menu item</p>
                    <p className="text-muted-foreground">• Sub-menu: "Users" section</p>
                    <p className="text-muted-foreground">• Top right: Green "+ Add User" button</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0 text-sm">
                  2
                </div>
                <div className="flex-1 space-y-2">
                  <p className="font-medium text-foreground">Click "+ Add User" Button</p>
                  <div className="bg-muted/50 rounded-lg p-3 border text-xs space-y-1">
                    <p className="font-medium text-foreground">Location:</p>
                    <p className="text-muted-foreground">• Top right corner of the Users list</p>
                    <p className="text-muted-foreground">• Green colored button</p>
                    <p className="text-muted-foreground">• Has a "+" icon</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0 text-sm">
                  3
                </div>
                <div className="flex-1 space-y-3">
                  <p className="font-medium text-foreground">Fill in User Details</p>
                  
                  <div className="bg-white rounded-lg p-4 border-2 border-primary/30 space-y-3">
                    <p className="text-xs font-medium text-foreground">Form Fields:</p>
                    
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Email Field:</p>
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-muted px-2 py-1.5 rounded flex-1 border">
                            beginner1@test.com
                          </code>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard("beginner1@test.com", 0)}
                          >
                            {copiedIndex === 0 ? (
                              <Check className="w-4 h-4 text-green-600" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Password Field:</p>
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-muted px-2 py-1.5 rounded flex-1 border">
                            Test123!
                          </code>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard("Test123!", 1)}
                          >
                            {copiedIndex === 1 ? (
                              <Check className="w-4 h-4 text-green-600" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                        <p className="text-xs text-orange-600 italic mt-1">
                          ⚠️ Case-sensitive! Must have uppercase T and !
                        </p>
                      </div>

                      <div className="bg-orange-50 rounded-lg p-3 border border-orange-200 space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-green-600 rounded flex items-center justify-center bg-green-600">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                          <p className="text-xs font-bold text-orange-900">Auto Confirm User</p>
                        </div>
                        <p className="text-xs text-orange-700">
                          <strong>YOU MUST CHECK THIS BOX!</strong> Without it, users need email verification which isn't configured.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0 text-sm">
                  4
                </div>
                <div className="flex-1 space-y-2">
                  <p className="font-medium text-foreground">Click "Create User"</p>
                  <div className="bg-muted/50 rounded-lg p-3 border text-xs space-y-1">
                    <p className="text-muted-foreground">• Button is at the bottom of the form</p>
                    <p className="text-muted-foreground">• User will appear in the Users list immediately</p>
                    <p className="text-muted-foreground">• Status will show as "Confirmed" (green)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0 text-sm">
                  5
                </div>
                <div className="flex-1 space-y-2">
                  <p className="font-medium text-foreground">Repeat for Other Users (Optional)</p>
                  <div className="bg-accent/50 rounded-lg p-3 border text-xs">
                    <p className="text-foreground mb-2">
                      <strong>Quick Test:</strong> Create just beginner1@test.com first
                    </p>
                    <p className="text-muted-foreground">
                      Test login immediately. Create the other 3 users later to explore different progression stages.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* All 4 Users Reference */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">All 4 Users to Create</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {TEST_USERS.map((user, index) => (
              <Card key={user.email} className="bg-muted/50">
                <CardContent className="pt-4 space-y-2">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium text-sm text-foreground">{user.stage}</p>
                      <p className="text-xs text-muted-foreground">{user.name}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">User {index + 1}/4</Badge>
                  </div>
                  
                  <div className="grid grid-cols-[auto_1fr_auto] gap-2 items-center">
                    <p className="text-xs text-muted-foreground">Email:</p>
                    <code className="text-xs bg-white px-2 py-1 rounded border">
                      {user.email}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0"
                      onClick={() => copyToClipboard(user.email, 100 + index * 2)}
                    >
                      {copiedIndex === 100 + index * 2 ? (
                        <Check className="w-3 h-3 text-green-600" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-[auto_1fr_auto] gap-2 items-center">
                    <p className="text-xs text-muted-foreground">Pass:</p>
                    <code className="text-xs bg-white px-2 py-1 rounded border">
                      {user.password}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0"
                      onClick={() => copyToClipboard(user.password, 100 + index * 2 + 1)}
                    >
                      {copiedIndex === 100 + index * 2 + 1 ? (
                        <Check className="w-3 h-3 text-green-600" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>

        {/* Common Mistakes */}
        <Card className="border-red-500 bg-red-50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Common Mistakes to Avoid
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-foreground">
                  <strong>Forgetting "Auto Confirm User" checkbox</strong>
                  <br />
                  <span className="text-xs text-muted-foreground">
                    Without this, login will fail. Always check it!
                  </span>
                </p>
              </div>
              
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-foreground">
                  <strong>Wrong password format</strong>
                  <br />
                  <span className="text-xs text-muted-foreground">
                    Must be exactly: Test123! (not test123! or Test123)
                  </span>
                </p>
              </div>
              
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-foreground">
                  <strong>Typos in email</strong>
                  <br />
                  <span className="text-xs text-muted-foreground">
                    Use the copy buttons! Don't type manually
                  </span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Success Checklist */}
        <Card className="border-green-500 bg-green-50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Success Checklist
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="text-foreground font-medium mb-2">Before clicking Continue:</p>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-muted-foreground rounded" />
                <p className="text-muted-foreground">Opened Supabase Auth Dashboard</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-muted-foreground rounded" />
                <p className="text-muted-foreground">Clicked "+ Add User"</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-muted-foreground rounded" />
                <p className="text-muted-foreground">Entered: beginner1@test.com</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-muted-foreground rounded" />
                <p className="text-muted-foreground">Entered password: Test123!</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-muted-foreground rounded" />
                <p className="text-muted-foreground">✓ Checked "Auto Confirm User"</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-muted-foreground rounded" />
                <p className="text-muted-foreground">Clicked "Create User"</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-muted-foreground rounded" />
                <p className="text-muted-foreground">See user in Users list</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Continue Button */}
        <Card className="border-green-500 bg-green-50">
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-foreground mb-3 text-center">
              ✅ After creating auth user(s) with password in Supabase:
            </p>
            <Button 
              onClick={onContinue}
              className="w-full"
              size="lg"
            >
              I've Created Auth Users - Continue to Login
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>

        {/* Skip Option */}
        <Button 
          onClick={onContinue}
          variant="ghost"
          className="w-full"
        >
          Skip for now - I'll do this later
        </Button>
      </div>
    </div>
  );
}

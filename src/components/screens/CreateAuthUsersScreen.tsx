import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { AlertCircle, ExternalLink, Copy, Check, ChevronRight, User } from "lucide-react";

interface CreateAuthUsersScreenProps {
  onContinue: () => void;
}

const TEST_USERS = [
  { 
    email: "beginner1@test.com", 
    password: "Test123!",
    name: "Arjun Patel",
    stage: "Beginner", 
    prn: "LG2024001",
    description: "New to spiritual learning, just getting started"
  },
  { 
    email: "regular1@test.com", 
    password: "Test123!",
    name: "Meera Gupta",
    stage: "Regular", 
    prn: "LG2024011",
    description: "Active learner, consistent practice"
  },
  { 
    email: "dedicated1@test.com", 
    password: "Test123!",
    name: "Lakshmi Krishnan",
    stage: "Dedicated", 
    prn: "LG2024021",
    description: "Power user, daily rituals and study"
  },
  { 
    email: "advanced1@test.com", 
    password: "Test123!",
    name: "Swami Krishna Das",
    stage: "Advanced", 
    prn: "LG2024031",
    description: "Expert practitioner, spiritual teacher"
  },
];

export function CreateAuthUsersScreen({ onContinue }: CreateAuthUsersScreenProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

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
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Create Test Auth Users
          </h1>
          <p className="text-muted-foreground">
            Set up 4 test accounts to explore all app features
          </p>
        </div>

        {/* Why This is Needed */}
        <Card className="border-orange-500">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              Why You're Seeing This
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <p className="text-sm text-foreground mb-2">
                <strong>The Error:</strong> "Invalid login credentials"
              </p>
              <p className="text-sm text-muted-foreground">
                This means Supabase Auth users haven't been created yet.
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <p className="font-medium text-foreground">What You Have:</p>
              <ul className="space-y-1 text-muted-foreground ml-4">
                <li>✅ Database tables created (users, profiles, etc.)</li>
                <li>✅ 40 test profiles with learning data</li>
                <li>✅ XP, streaks, badges all populated</li>
              </ul>
            </div>

            <div className="space-y-2 text-sm">
              <p className="font-medium text-foreground">What's Missing:</p>
              <ul className="space-y-1 text-muted-foreground ml-4">
                <li>❌ Supabase Auth users (login credentials)</li>
              </ul>
            </div>

            <div className="bg-accent rounded-lg p-3 border border-primary/20">
              <p className="text-sm font-medium text-foreground mb-1">
                Quick Fix:
              </p>
              <p className="text-sm text-muted-foreground">
                Create 4 auth users in Supabase Dashboard (takes 2 minutes)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Step-by-Step Guide */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Step-by-Step Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Step 1 */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground mb-2">Open Supabase Auth Dashboard</p>
                  <Button
                    onClick={() => window.open('https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/auth/users', '_blank')}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open Supabase Dashboard
                  </Button>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground mb-2">Click "Add User" Button</p>
                  <p className="text-sm text-muted-foreground">
                    You'll see a green "+ Add User" button in the top right
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground mb-3">Create Each User</p>
                  <p className="text-sm text-muted-foreground mb-3">Copy these details for each user:</p>
                  
                  <div className="space-y-3">
                    {TEST_USERS.map((user, index) => (
                      <Card key={user.email} className="bg-muted/50">
                        <CardContent className="pt-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">{user.stage}</p>
                              <p className="text-xs text-muted-foreground">{user.name} • {user.prn}</p>
                            </div>
                            <Badge variant="outline" className="text-xs">User {index + 1}/4</Badge>
                          </div>
                          
                          <div className="space-y-2">
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Email:</p>
                              <div className="flex items-center gap-2">
                                <code className="text-xs bg-white px-2 py-1 rounded flex-1 border">
                                  {user.email}
                                </code>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => copyToClipboard(user.email, index * 2)}
                                >
                                  {copiedIndex === index * 2 ? (
                                    <Check className="w-4 h-4 text-green-600" />
                                  ) : (
                                    <Copy className="w-4 h-4" />
                                  )}
                                </Button>
                              </div>
                            </div>
                            
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Password:</p>
                              <div className="flex items-center gap-2">
                                <code className="text-xs bg-white px-2 py-1 rounded flex-1 border">
                                  {user.password}
                                </code>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => copyToClipboard(user.password, index * 2 + 1)}
                                >
                                  {copiedIndex === index * 2 + 1 ? (
                                    <Check className="w-4 h-4 text-green-600" />
                                  ) : (
                                    <Copy className="w-4 h-4" />
                                  )}
                                </Button>
                              </div>
                            </div>
                          </div>
                          
                          <p className="text-xs text-muted-foreground italic">
                            {user.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground mb-2">⚠️ Check "Auto Confirm User"</p>
                  <div className="bg-orange-50 rounded p-3 border border-orange-200">
                    <p className="text-sm font-medium text-orange-800 mb-1">
                      This is CRITICAL!
                    </p>
                    <p className="text-xs text-orange-600">
                      Without this checkbox, users need email verification (which isn't configured yet). Make sure to check this box for each user!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 5 */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                  5
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground mb-2">Verify All 4 Users Created</p>
                  <p className="text-sm text-muted-foreground">
                    You should see 4 users in the Supabase Auth Users list
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Reference */}
        <Card className="bg-accent/50">
          <CardHeader>
            <CardTitle className="text-base">Quick Reference</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Password for all users:</span>
              <div className="flex items-center gap-2">
                <code className="bg-white px-2 py-1 rounded border text-xs">Test123!</code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard("Test123!", 999)}
                >
                  {copiedIndex === 999 ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Total users to create:</span>
              <Badge>4 users</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Estimated time:</span>
              <Badge variant="outline">2-3 minutes</Badge>
            </div>
          </CardContent>
        </Card>

        {/* What You'll Be Able to Test */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">What You Can Test After Setup</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {TEST_USERS.map((user) => (
              <div key={user.email} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm text-foreground">{user.stage} User</p>
                  <p className="text-xs text-muted-foreground">{user.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Continue Button */}
        <Card className="border-green-500 bg-green-50">
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-foreground mb-3 text-center">
              ✅ After creating the auth users in Supabase Dashboard:
            </p>
            <Button 
              onClick={onContinue}
              className="w-full"
              size="lg"
            >
              I've Created the Auth Users - Continue to Login
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>

        {/* Quick Test Info */}
        <Card className="bg-accent/50 border-orange-500">
          <CardHeader>
            <CardTitle className="text-sm">Quick Test (Create Just 1 User)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="text-muted-foreground">
              To get started quickly, create just the first user:
            </p>
            <div className="bg-white rounded-lg p-3 border">
              <p className="text-xs font-medium text-foreground mb-2">Create this user in Supabase:</p>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Email:</span>
                  <code className="text-xs bg-muted px-2 py-1 rounded">beginner1@test.com</code>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Password:</span>
                  <code className="text-xs bg-muted px-2 py-1 rounded">Test123!</code>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Auto Confirm:</span>
                  <code className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">✓ Checked</code>
                </div>
              </div>
            </div>
            <p className="text-xs text-muted-foreground italic">
              Then click continue and try logging in!
            </p>
          </CardContent>
        </Card>

        {/* Skip Option */}
        <Button 
          onClick={onContinue}
          variant="ghost"
          className="w-full"
        >
          Skip for now - I'll create them later
        </Button>
      </div>
    </div>
  );
}

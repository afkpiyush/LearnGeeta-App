import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  AlertCircle, 
  ExternalLink,
  CheckCircle,
  XCircle,
  Database,
  Key,
  Link as LinkIcon
} from "lucide-react";

interface SyncAuthUsersScreenProps {
  onContinue: () => void;
}

export function SyncAuthUsersScreen({ onContinue }: SyncAuthUsersScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-2xl mx-auto p-4 space-y-6 pb-24">
        {/* Header */}
        <div className="text-center pt-8 pb-4">
          <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
            <LinkIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Sync Auth Users with Database
          </h1>
          <p className="text-muted-foreground">
            Fix the UUID mismatch between auth and database
          </p>
        </div>

        {/* The Problem Explanation */}
        <Card className="border-red-500 bg-red-50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Why You're Getting 406 Error
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4 border border-red-200">
                <p className="font-medium text-foreground mb-2">What Happened:</p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">1.</span>
                    <p className="text-muted-foreground">
                      Seed script created user records with UUID: <code className="bg-red-100 px-1 rounded">11111111-1111-1111-1111-111111111111</code>
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">2.</span>
                    <p className="text-muted-foreground">
                      You created auth user in Dashboard, got NEW UUID: <code className="bg-red-100 px-1 rounded">e04b434c-67d8-47c3...</code>
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-red-600 font-bold">3.</span>
                    <p className="text-muted-foreground">
                      App queries database with auth UUID → <strong>No match found!</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-blue-600" />
                    <p className="font-medium text-foreground">Database Record</p>
                  </div>
                  <div className="bg-white rounded p-2 border text-xs">
                    <p className="text-muted-foreground mb-1">users table:</p>
                    <code className="text-blue-600 break-all">11111111-1111-1111-1111-111111111111</code>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Key className="w-4 h-4 text-orange-600" />
                    <p className="font-medium text-foreground">Auth User</p>
                  </div>
                  <div className="bg-white rounded p-2 border text-xs">
                    <p className="text-muted-foreground mb-1">auth.users:</p>
                    <code className="text-orange-600 break-all">e04b434c-67d8-47c3-a5de...</code>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <Badge variant="destructive" className="text-xs">
                  ❌ UUIDs Don't Match!
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* The Solution */}
        <Card className="border-green-500 bg-green-50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              The Solution: Sync Database with Auth UUIDs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <p className="text-foreground">
              We need to update the database records to use the SAME UUIDs as your auth users.
            </p>

            <div className="bg-white rounded-lg p-4 border border-green-200">
              <p className="font-medium text-foreground mb-3">The fix will:</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground">Find your auth user IDs from Supabase Auth</p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground">Delete old database records (wrong UUIDs)</p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground">Re-insert records with correct auth UUIDs</p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground">Now login will work! Auth UUID = Database UUID</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Step-by-Step Instructions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">How to Fix This</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1 */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0 text-sm">
                  1
                </div>
                <div className="flex-1 space-y-2">
                  <p className="font-medium text-foreground">Open Supabase SQL Editor</p>
                  <Button
                    onClick={() => window.open('https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/sql/new', '_blank')}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open SQL Editor
                  </Button>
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
                  <p className="font-medium text-foreground">Copy the SQL Script</p>
                  <div className="bg-muted rounded-lg p-3 border text-xs space-y-2">
                    <p className="text-muted-foreground">
                      The script is in: <code className="bg-white px-1 rounded">/supabase/create-auth-users.sql</code>
                    </p>
                    <p className="text-muted-foreground">
                      Copy the entire SQL script from that file
                    </p>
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
                <div className="flex-1 space-y-2">
                  <p className="font-medium text-foreground">Paste and Run in SQL Editor</p>
                  <div className="bg-muted rounded-lg p-3 border text-xs space-y-1">
                    <p className="text-muted-foreground">• Paste the SQL into the editor</p>
                    <p className="text-muted-foreground">• Click "RUN" button (or press Cmd/Ctrl + Enter)</p>
                    <p className="text-muted-foreground">• Wait for confirmation message</p>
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
                  <p className="font-medium text-foreground">Verify Success</p>
                  <div className="bg-green-50 rounded-lg p-3 border border-green-200 text-xs space-y-1">
                    <p className="text-green-900 font-medium">Look for success message:</p>
                    <code className="text-green-700">✅ Database records updated to match auth user IDs!</code>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* What the Script Does */}
        <Card className="bg-accent/50">
          <CardHeader>
            <CardTitle className="text-base">What the Script Does</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="space-y-2">
              <p className="text-foreground font-medium">For each test user (beginner1, regular1, dedicated1, advanced1):</p>
              
              <div className="bg-white rounded-lg p-3 border space-y-2">
                <div className="flex items-start gap-2">
                  <span className="text-primary font-bold">→</span>
                  <p className="text-muted-foreground">Looks up the auth user ID from <code className="bg-muted px-1 rounded">auth.users</code></p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary font-bold">→</span>
                  <p className="text-muted-foreground">Deletes old records with wrong UUID</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary font-bold">→</span>
                  <p className="text-muted-foreground">Inserts new records with correct auth UUID</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary font-bold">→</span>
                  <p className="text-muted-foreground">Includes user info, profile, XP, badges</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <p className="text-blue-900 font-medium mb-1">Result:</p>
              <p className="text-blue-700">Database UUID now matches Auth UUID → Login works! ✨</p>
            </div>
          </CardContent>
        </Card>

        {/* Prerequisites */}
        <Card className="border-orange-500 bg-orange-50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              Important: Prerequisites
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="text-foreground font-medium">Before running the script, make sure you have:</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-orange-600 rounded" />
                <p className="text-muted-foreground">Created auth users in Supabase Dashboard</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-orange-600 rounded" />
                <p className="text-muted-foreground">At least beginner1@test.com with password Test123!</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-orange-600 rounded" />
                <p className="text-muted-foreground">Checked "Auto Confirm User" checkbox</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-orange-600 rounded" />
                <p className="text-muted-foreground">User appears in Authentication → Users list</p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-3 border border-orange-200 mt-3">
              <p className="text-xs text-orange-900">
                If you haven't created auth users yet, go back to the previous screen first!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Summary */}
        <Card className="border-primary">
          <CardContent className="pt-6 space-y-3">
            <div className="text-center space-y-2">
              <p className="text-sm font-medium text-foreground">Quick Summary</p>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p>1. Auth users created ✅ (different UUIDs)</p>
                <p>2. Database has old UUIDs ❌</p>
                <p>3. Run SQL script → Sync UUIDs ✨</p>
                <p>4. Login works! 🎉</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Continue Button */}
        <Card className="border-green-500 bg-green-50">
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-foreground mb-3 text-center">
              ✅ After running the SQL script:
            </p>
            <Button 
              onClick={onContinue}
              className="w-full"
              size="lg"
            >
              I've Synced the UUIDs - Continue to Login
            </Button>
          </CardContent>
        </Card>

        {/* Back Option */}
        <Button 
          onClick={onContinue}
          variant="ghost"
          className="w-full"
        >
          Skip - Go to Login Anyway
        </Button>
      </div>
    </div>
  );
}

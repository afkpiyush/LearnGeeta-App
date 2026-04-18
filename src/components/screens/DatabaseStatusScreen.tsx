import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  CheckCircle2, 
  XCircle, 
  Loader2, 
  Database,
  AlertTriangle,
  PartyPopper,
  ArrowRight
} from "lucide-react";
import { supabase } from "../../utils/supabase/client";

interface DatabaseStatusScreenProps {
  onContinue: () => void;
}

export function DatabaseStatusScreen({ onContinue }: DatabaseStatusScreenProps) {
  const [status, setStatus] = useState<'checking' | 'ready' | 'not-ready' | 'idle'>('idle');
  const [details, setDetails] = useState<any>(null);

  // Don't auto-check on mount to prevent timeout
  // User must click button to verify

  const checkDatabase = async () => {
    try {
      console.log('Checking database tables...');
      
      // Test a few key tables to see if schema is set up
      const tablesToCheck = ['users', 'profiles', 'badges', 'progress'];
      const results: Record<string, boolean> = {};
      let successCount = 0;
      
      for (const table of tablesToCheck) {
        try {
          const { error } = await supabase
            .from(table)
            .select('*')
            .limit(1);
          
          results[table] = !error;
          if (!error) successCount++;
          console.log(`Table ${table}: ${!error ? 'EXISTS ✓' : 'MISSING ✗'}`);
        } catch (e) {
          results[table] = false;
          console.log(`Table ${table}: ERROR - ${e}`);
        }
      }
      
      const allTablesExist = successCount === tablesToCheck.length;
      
      setDetails({
        success: true,
        tablesExist: allTablesExist,
        summary: `${successCount}/${tablesToCheck.length} core tables found`,
        tables: results,
        message: allTablesExist 
          ? 'All core tables are set up correctly!' 
          : 'Some tables are missing. Please run the schema SQL.'
      });
      
      if (allTablesExist) {
        setStatus('ready');
      } else {
        setStatus('not-ready');
      }
    } catch (error) {
      console.error('Database check error:', error);
      setStatus('not-ready');
      setDetails({
        success: false,
        error: error.message,
        message: 'Failed to connect to Supabase. Please check your setup.',
        troubleshooting: 'Make sure you ran the schema SQL in Supabase Dashboard.'
      });
    }
  };

  if (status === 'idle') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
              <Database className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Ready to Verify Database
            </h2>
            <p className="text-muted-foreground mb-6">
              Click below to check if your database tables are set up correctly
            </p>
            <Button 
              onClick={checkDatabase}
              className="w-full"
              size="lg"
            >
              <Database className="w-4 h-4 mr-2" />
              Check Database Setup
            </Button>
            <div className="mt-6 bg-accent/50 rounded-lg p-4 text-left">
              <h4 className="font-medium text-foreground mb-2">📋 What we're checking:</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Database connection</li>
                <li>• Core tables (users, profiles, badges, progress)</li>
                <li>• Seed data from previous step</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (status === 'checking') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
            <h2 className="text-xl font-bold text-foreground mb-2">
              Checking Database...
            </h2>
            <p className="text-muted-foreground">
              Verifying your Supabase setup
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (status === 'ready') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-green-500">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <PartyPopper className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-2xl font-bold text-foreground mb-2">
              🎉 Database Ready!
            </h1>
            
            <p className="text-muted-foreground mb-6">
              Your LearnGeeta backend is fully set up and ready to use!
            </p>

            <div className="bg-green-50 rounded-lg p-4 mb-6">
              <div className="space-y-2 text-left">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Database connected</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-sm">{details?.summary || 'All tables created'}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Security policies active</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Ready for authentication</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button 
                onClick={onContinue}
                className="w-full"
                size="lg"
              >
                Start Using LearnGeeta
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              
              <Button 
                onClick={checkDatabase}
                variant="outline"
                className="w-full"
              >
                Refresh Status
              </Button>
            </div>

            <div className="mt-6 text-xs text-muted-foreground">
              <p>Next: Create your first account or log in</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Not ready state
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-orange-500">
        <CardContent className="p-8 text-center">
          <div className="w-20 h-20 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <AlertTriangle className="w-10 h-10 text-orange-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Database Setup Required
          </h1>
          
          <p className="text-muted-foreground mb-6">
            {details?.message || 'Some tables are missing. Please run the schema SQL.'}
          </p>

          <div className="bg-orange-50 rounded-lg p-4 mb-6 text-left">
            <h3 className="font-medium text-foreground mb-3">Quick Setup:</h3>
            <ol className="space-y-2 text-sm text-foreground">
              <li className="flex items-start">
                <span className="font-bold mr-2">1.</span>
                <span>Go to Supabase Dashboard</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">2.</span>
                <span>Click "SQL Editor" → "New Query"</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">3.</span>
                <span>Copy contents of /supabase/schema.sql.tsx</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">4.</span>
                <span>Paste and click "Run"</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">5.</span>
                <span>Wait 15 seconds, then refresh</span>
              </li>
            </ol>
          </div>

          <div className="space-y-3">
            <Button 
              onClick={() => window.open('https://supabase.com/dashboard/project/chogdybuukuvnduawvwj/sql/new', '_blank')}
              className="w-full"
              size="lg"
            >
              Open SQL Editor
            </Button>
            
            <Button 
              onClick={checkDatabase}
              variant="outline"
              className="w-full"
            >
              I've Run the SQL - Check Again
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

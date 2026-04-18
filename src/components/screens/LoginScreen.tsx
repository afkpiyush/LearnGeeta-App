import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Card, CardContent } from "../ui/card";
import { Eye, EyeOff, ArrowLeft, Loader2 } from "lucide-react";
import { loginWithEmail, loginWithPhone } from "../../utils/auth";
import { toast } from "sonner";

interface LoginScreenProps {
  variant: 'minimal' | 'modern' | 'premium' | 'youthful';
  loginMethod?: 'phone' | 'email';
  country?: string;
  onLogin: (user?: any, session?: any, profile?: any) => void;
  onRegister: () => void;
  onBack?: () => void;
}

export function LoginScreen({ 
  variant, 
  loginMethod = 'phone', 
  country = 'India',
  onLogin, 
  onRegister,
  onBack 
}: LoginScreenProps) {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [countryCode, setCountryCode] = useState("+91");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getVariantStyles = () => {
    switch (variant) {
      case 'minimal':
        return {
          bg: 'bg-gradient-to-b from-orange-50 to-white',
          logoColor: 'bg-primary',
          accentColor: 'text-primary',
          buttonStyle: 'bg-primary hover:bg-primary/90',
          cardStyle: 'bg-white/80 backdrop-blur-sm'
        };
      case 'modern':
        return {
          bg: 'bg-gradient-to-br from-slate-50 to-orange-50',
          logoColor: 'bg-gradient-to-r from-primary to-secondary',
          accentColor: 'text-slate-700',
          buttonStyle: 'bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90',
          cardStyle: 'bg-white shadow-xl border-0'
        };
      case 'premium':
        return {
          bg: 'bg-gradient-to-b from-amber-50 via-orange-50 to-red-50',
          logoColor: 'bg-gradient-to-br from-yellow-600 via-orange-600 to-red-600',
          accentColor: 'text-amber-800',
          buttonStyle: 'bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700',
          cardStyle: 'bg-white/90 backdrop-blur-md shadow-2xl border border-orange-200'
        };
      case 'youthful':
        return {
          bg: 'bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50',
          logoColor: 'bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500',
          accentColor: 'text-pink-600',
          buttonStyle: 'bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600',
          cardStyle: 'bg-white/95 backdrop-blur-sm shadow-lg border border-pink-200'
        };
    }
  };

  const styles = getVariantStyles();

  const handleLogin = async () => {
    setError(null);
    setIsLoading(true);

    try {
      let result;
      
      if (loginMethod === 'email') {
        if (!email || !password) {
          setError('Please enter email and password');
          setIsLoading(false);
          return;
        }
        result = await loginWithEmail(email.trim(), password);
      } else {
        if (!phone || !password) {
          setError('Please enter phone number and password');
          setIsLoading(false);
          return;
        }
        const fullPhone = `${countryCode}${phone}`;
        result = await loginWithPhone(fullPhone, password);
      }

      console.log('Login successful:', result);
      toast.success(`Welcome back${result.profile?.full_name ? ', ' + result.profile.full_name : ''}!`);
      
      // Call onLogin with user data
      onLogin(result.user, result.session, result.profile);
    } catch (err: any) {
      console.error('Login failed:', err);
      setError(err.message || 'Login failed. Please check your credentials.');
      toast.error(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${styles.bg} flex flex-col`}>
      {/* Back Button */}
      {onBack && (
        <div className="pt-6 px-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Change Country</span>
          </button>
        </div>
      )}

      {/* Header */}
      <div className={`${onBack ? 'pt-6' : 'pt-12'} pb-8 text-center`}>
        <div className={`w-20 h-20 ${styles.logoColor} rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg`}>
          <span className="text-white font-bold text-2xl">॥</span>
        </div>
        <h1 className={`text-2xl font-bold ${styles.accentColor} mb-2`}>
          {variant === 'minimal' && 'Welcome to LearnGeeta'}
          {variant === 'modern' && 'Discover Ancient Wisdom'}
          {variant === 'premium' && 'श्रीमद्भगवद्गीता'}
          {variant === 'youthful' && 'Your Spiritual Journey Begins'}
        </h1>
        <p className="text-muted-foreground text-sm px-8">
          {loginMethod === 'phone' 
            ? (variant === 'minimal' ? 'Enter your WhatsApp number to continue' : 'Login with your phone number')
            : (variant === 'minimal' ? 'Enter your email to continue' : 'Login with your email address')
          }
        </p>
        {country && (
          <p className="text-xs text-muted-foreground mt-2">
            📍 {country}
          </p>
        )}
      </div>

      {/* Login Form */}
      <div className="flex-1 px-6">
        <Card className={styles.cardStyle}>
          <CardContent className="p-6 space-y-6">
            {/* Phone Number Input (India) */}
            {loginMethod === 'phone' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  WhatsApp Number
                </label>
                <div className="flex space-x-2">
                  <Select value={countryCode} onValueChange={setCountryCode}>
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="+91">🇮🇳 +91</SelectItem>
                      <SelectItem value="+1">🇺🇸 +1</SelectItem>
                      <SelectItem value="+44">🇬🇧 +44</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    type="tel"
                    placeholder="10-digit number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1"
                  />
                </div>
              </div>
            )}

            {/* Email Input (International) */}
            {loginMethod === 'email' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                />
              </div>
            )}

            {/* Password Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                <p className="text-sm text-destructive text-center">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <Button 
              onClick={handleLogin}
              disabled={isLoading}
              className={`w-full ${styles.buttonStyle} text-white shadow-lg`}
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Logging in...
                </>
              ) : (
                'Login to LearnGeeta'
              )}
            </Button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            {/* Register Button */}
            <Button 
              onClick={onRegister}
              variant="outline"
              className="w-full"
              size="lg"
            >
              Create New Account
            </Button>

            {/* Help Text */}
            <div className="text-center">
              <button className={`text-sm ${styles.accentColor} hover:underline`}>
                Need help? Contact Support
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <div className="p-6 text-center">
        <p className="text-xs text-muted-foreground">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
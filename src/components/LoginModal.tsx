import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Globe, Mail, Phone, Eye, EyeOff } from "lucide-react";
import { loginWithEmail, loginWithPhone } from "../utils/auth";
import type { UserProfile } from "../utils/auth";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: any, session: any, profile: UserProfile) => void;
  onContinueAsGuest: () => void;
}

interface Country {
  name: string;
  code: string;
  flag: string;
  phoneCode: string;
}

const COUNTRIES: Country[] = [
  { name: "India", code: "IN", flag: "🇮🇳", phoneCode: "+91" },
  { name: "United States", code: "US", flag: "🇺🇸", phoneCode: "+1" },
  { name: "United Kingdom", code: "GB", flag: "🇬🇧", phoneCode: "+44" },
  { name: "Canada", code: "CA", flag: "🇨🇦", phoneCode: "+1" },
  { name: "Australia", code: "AU", flag: "🇦🇺", phoneCode: "+61" },
  { name: "Singapore", code: "SG", flag: "🇸🇬", phoneCode: "+65" },
  { name: "United Arab Emirates", code: "AE", flag: "🇦🇪", phoneCode: "+971" },
  { name: "Germany", code: "DE", flag: "🇩🇪", phoneCode: "+49" },
  { name: "France", code: "FR", flag: "🇫🇷", phoneCode: "+33" },
  { name: "Nepal", code: "NP", flag: "🇳🇵", phoneCode: "+977" },
  { name: "Sri Lanka", code: "LK", flag: "🇱🇰", phoneCode: "+94" },
  { name: "Malaysia", code: "MY", flag: "🇲🇾", phoneCode: "+60" },
  { name: "South Africa", code: "ZA", flag: "🇿🇦", phoneCode: "+27" },
  { name: "New Zealand", code: "NZ", flag: "🇳🇿", phoneCode: "+64" },
  { name: "Ireland", code: "IE", flag: "🇮🇪", phoneCode: "+353" },
];

export function LoginModal({
  isOpen,
  onClose,
  onLoginSuccess,
  onContinueAsGuest,
}: LoginModalProps) {
  const [selectedCountryCode, setSelectedCountryCode] = useState("IN");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedCountry = COUNTRIES.find(c => c.code === selectedCountryCode);
  const loginMethod = selectedCountryCode === "IN" ? "phone" : "email";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      let result;
      if (loginMethod === "email") {
        console.log('[LoginModal] 📧 Attempting email login:', email);
        result = await loginWithEmail(email, password);
      } else {
        const fullPhone = `${selectedCountry!.phoneCode}${phone}`;
        console.log('[LoginModal] 📱 Attempting phone login:', fullPhone);
        result = await loginWithPhone(fullPhone, password);
      }

      console.log('[LoginModal] ✅ Login successful');
      onLoginSuccess(result.user, result.session, result.profile);
      onClose();
    } catch (err: any) {
      console.error('[LoginModal] ❌ Login error:', err);
      setError(err.message || "Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent 
        side="bottom" 
        className="rounded-t-3xl p-0 w-full max-w-[390px] left-1/2 right-auto -translate-x-1/2"
        style={{ width: 'min(390px, 100vw)' }}
      >
        {/* Header */}
        <div className="bg-primary text-white px-5 pt-6 pb-5 rounded-t-3xl">
          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-full mx-auto mb-2 flex items-center justify-center backdrop-blur-sm">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <SheetTitle className="text-white text-lg mb-1">Login to Unlock</SheetTitle>
            <SheetDescription className="text-orange-100/90 text-xs">
              Sign in to access premium content and features
            </SheetDescription>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
          {/* Country Selector */}
          <div className="space-y-2">
            <Label htmlFor="modal-country" className="text-xs font-semibold text-foreground">
              Select Your Country
            </Label>
            <Select value={selectedCountryCode} onValueChange={setSelectedCountryCode}>
              <SelectTrigger id="modal-country" className="w-full h-10 bg-input-background border-border text-sm">
                <SelectValue>
                  {selectedCountry && (
                    <span className="flex items-center gap-2">
                      <span className="text-base">{selectedCountry.flag}</span>
                      <span className="text-sm font-medium">{selectedCountry.name}</span>
                    </span>
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="max-h-[200px]">
                {COUNTRIES.map((country) => (
                  <SelectItem key={country.code} value={country.code}>
                    <span className="flex items-center gap-2">
                      <span className="text-base">{country.flag}</span>
                      <span className="text-sm">{country.name}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email or Phone Input */}
            <div className="space-y-2">
              <Label htmlFor="modal-credential" className="text-xs font-semibold text-foreground flex items-center gap-2">
                {loginMethod === "phone" ? (
                  <>
                    <Phone className="w-3.5 h-3.5 text-primary" />
                    Phone Number
                  </>
                ) : (
                  <>
                    <Mail className="w-3.5 h-3.5 text-primary" />
                    Email Address
                  </>
                )}
              </Label>
              
              {loginMethod === "phone" ? (
                <div className="flex gap-2">
                  <div className="w-16 h-10 bg-input-background border border-border rounded-lg flex items-center justify-center">
                    <span className="text-xs font-medium text-muted-foreground">
                      {selectedCountry?.phoneCode}
                    </span>
                  </div>
                  <Input
                    id="modal-credential"
                    type="tel"
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 h-10 bg-input-background border-border text-sm"
                    required
                  />
                </div>
              ) : (
                <Input
                  id="modal-credential"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 bg-input-background border-border text-sm"
                  required
                />
              )}
              <p className="text-xs text-muted-foreground">
                {loginMethod === "phone" 
                  ? "Enter your registered WhatsApp number" 
                  : "Enter your registered email address"}
              </p>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <Label htmlFor="modal-password" className="text-xs font-semibold text-foreground">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="modal-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-10 bg-input-background border-border pr-10 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                <p className="text-xs text-destructive">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <Button
              type="submit"
              className="w-full h-10"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>

            {/* Test Credentials Helper */}
            <div className="bg-accent/30 border border-primary/10 rounded-lg p-2.5">
              <p className="text-xs text-muted-foreground leading-relaxed">
                <span className="font-semibold text-foreground">Testing?</span> Use{" "}
                <span className="font-mono text-primary">beginner1@test.com</span> with password{" "}
                <span className="font-mono text-primary">Test123!</span>
              </p>
            </div>
          </form>

          {/* Continue as Guest */}
          <div className="pt-2 border-t border-border">
            <Button
              onClick={() => {
                onContinueAsGuest();
                onClose();
              }}
              variant="outline"
              className="w-full h-10"
              type="button"
            >
              Continue as Guest (limited)
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

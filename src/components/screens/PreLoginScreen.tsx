import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Mail, Phone, Sparkles } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { requestOtp, verifyOtp, type OtpChannel, type UserProfile } from "../../utils/auth";
import { toast } from "sonner@2.0.3";

interface PreLoginScreenProps {
  onLogin?: (user: any, session: any, profile: UserProfile | null) => void;
  onSkipLogin?: () => void;
  onNavigate?: (screen: string) => void;
}

interface Country {
  name: string;
  code: string;
  flag: string;
  phoneCode: string;
}

const COUNTRIES: Country[] = [
  { name: "India", code: "IN", flag: "IN", phoneCode: "+91" },
  { name: "United States", code: "US", flag: "US", phoneCode: "+1" },
  { name: "United Kingdom", code: "GB", flag: "GB", phoneCode: "+44" },
  { name: "Canada", code: "CA", flag: "CA", phoneCode: "+1" },
  { name: "Australia", code: "AU", flag: "AU", phoneCode: "+61" },
  { name: "Singapore", code: "SG", flag: "SG", phoneCode: "+65" },
  { name: "United Arab Emirates", code: "AE", flag: "AE", phoneCode: "+971" },
  { name: "Germany", code: "DE", flag: "DE", phoneCode: "+49" },
  { name: "France", code: "FR", flag: "FR", phoneCode: "+33" },
];

export function PreLoginScreen({ onLogin, onSkipLogin, onNavigate }: PreLoginScreenProps) {
  const [selectedCountryCode, setSelectedCountryCode] = useState("IN");
  const [mode, setMode] = useState<"entry" | "auth">("entry");
  const [channel, setChannel] = useState<OtpChannel>("phone");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [pendingValue, setPendingValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isReturning, setIsReturning] = useState(false);

  const selectedCountry = useMemo(
    () => COUNTRIES.find((c) => c.code === selectedCountryCode),
    [selectedCountryCode],
  );

  useEffect(() => {
    const hasSeenApp = localStorage.getItem("learngeeta_has_account") === "true";
    setIsReturning(hasSeenApp);

    const preferredChannel = localStorage.getItem("learngeeta_auth_channel");
    if (preferredChannel === "phone" || preferredChannel === "email") {
      setChannel(preferredChannel);
      setMode("auth");
      localStorage.removeItem("learngeeta_auth_channel");
    }
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  useEffect(() => {
    if (!otpSent || channel !== "phone") return;

    const navAny = navigator as any;
    if (!("OTPCredential" in window) || !navAny.credentials?.get) return;

    const controller = new AbortController();

    navAny.credentials
      .get({
        otp: { transport: ["sms"] },
        signal: controller.signal,
      })
      .then((otpCredential: any) => {
        if (otpCredential?.code) {
          setOtp(otpCredential.code);
        }
      })
      .catch(() => {
        // Silent fallback when Web OTP API is unavailable.
      });

    return () => controller.abort();
  }, [otpSent, channel]);

  const navigateTo = (screen: string) => {
    if (onNavigate) {
      onNavigate(screen);
      return;
    }
    if (screen === "home") window.location.href = "/";
    if (screen === "onboarding") window.location.href = "/onboarding";
  };

  const getCredential = () => {
    if (channel === "phone") {
      if (!phone.trim()) return "";
      return `${selectedCountry?.phoneCode || "+91"}${phone.trim()}`;
    }
    return email.trim();
  };

  const handleRequestOtp = async () => {
    const credential = getCredential();
    if (!credential) {
      setError(channel === "phone" ? "Please enter your mobile number" : "Please enter your email");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      await requestOtp(channel, credential);
      setPendingValue(credential);
      setOtpSent(true);
      setCooldown(30);
      toast.success("OTP sent", {
        description: channel === "phone" ? "Check your SMS inbox" : "Check your email inbox",
      });
    } catch (err: any) {
      setError(err.message || "Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      setError("Please enter the 6-digit OTP");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const result = await verifyOtp(channel, pendingValue, otp);

      localStorage.setItem("learngeeta_has_account", "true");
      localStorage.setItem("learngeeta_last_login_channel", channel);

      if (onLogin) {
        onLogin(result.user, result.session, result.profile);
      }

      const isOnboardingDone = localStorage.getItem("learngeeta_onboarding_done") === "true";
      if (isOnboardingDone) {
        toast.success("Welcome back, Sadhak");
        navigateTo("home");
      } else {
        toast.success("Namaste! Let us personalize your learning journey.");
        navigateTo("onboarding");
      }
    } catch (err: any) {
      setError(err.message || "Invalid OTP");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#FFF6EA_0%,#FFFCF7_42%,#FFFFFF_100%)]">
      <div className="px-5 pt-8 pb-6">
        <div className="mx-auto max-w-sm text-center">
          <div className="w-20 h-20 bg-white rounded-3xl mx-auto mb-4 flex items-center justify-center shadow-[0_12px_30px_rgba(245,124,0,0.18)] p-2 border border-primary/10">
            <ImageWithFallback
              src="https://vivechan.learngeeta.com/wp-content/uploads/2022/12/cropped-Learngeeta-Logo.png"
              alt="LearnGeeta Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Namaste</h1>
          <p className="text-sm text-muted-foreground mt-2 leading-6">
            Begin your guided Bhagavad Gita journey with calm daily practice, satsang, and a supportive community.
          </p>
        </div>
      </div>

      <div className="px-4 pb-8">
        <Card className="max-w-sm mx-auto overflow-hidden border-primary/10 shadow-[0_16px_36px_rgba(183,98,20,0.12)]">
          <CardContent className="p-5 space-y-5">
            {mode === "entry" && (
              <>
                <div className="rounded-2xl bg-gradient-to-r from-primary/10 via-[#FFE8CC] to-secondary/10 border border-primary/10 px-4 py-3">
                  <p className="text-xs tracking-[0.12em] font-semibold text-primary uppercase">{isReturning ? "Welcome back" : "New to LearnGeeta"}</p>
                  <p className="text-sm mt-1 text-foreground leading-6">
                    {isReturning
                      ? "Continue in seconds and resume your spiritual practice."
                      : "From first shloka to steady sadhana, we guide each step with the right class and mentor."}
                  </p>
                </div>

                <div className="space-y-3">
                  <Button
                    type="button"
                    onClick={() => {
                      setChannel("phone");
                      setMode("auth");
                    }}
                    className="w-full h-12 text-base font-semibold"
                  >
                    <Phone className="w-4 h-4" />
                    Continue with Mobile Number
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setChannel("email");
                      setMode("auth");
                    }}
                    className="w-full h-12 text-base font-semibold"
                  >
                    <Mail className="w-4 h-4" />
                    Continue with Email
                  </Button>
                </div>

                <div className="rounded-2xl bg-[#FFF2E2] border border-[#F5D8B5] px-4 py-3">
                  <p className="text-xs text-muted-foreground leading-5">
                    <span className="font-semibold text-foreground">Why this matters:</span> We use your preferences to allocate the right batch timing, language, and guided path.
                  </p>
                </div>

                {onSkipLogin && (
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full rounded-full"
                    onClick={onSkipLogin}
                  >
                    Continue as Guest
                  </Button>
                )}
              </>
            )}

            {mode === "auth" && (
              <>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setMode("entry");
                      setOtpSent(false);
                      setOtp("");
                      setError(null);
                    }}
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {channel === "phone" ? "Mobile OTP" : "Email OTP"}
                  </span>
                </div>

                {channel === "phone" && (
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Mobile Number</Label>
                    <div className="flex gap-2">
                      <Select value={selectedCountryCode} onValueChange={setSelectedCountryCode}>
                        <SelectTrigger className="w-24 h-12 rounded-xl">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {COUNTRIES.map((country) => (
                            <SelectItem key={country.code} value={country.code}>
                              {country.flag} {country.phoneCode}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter mobile number"
                        className="h-12 rounded-xl text-base"
                        disabled={otpSent}
                      />
                    </div>
                  </div>
                )}

                {channel === "email" && (
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Email Address</Label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="h-12 rounded-xl text-base"
                      disabled={otpSent}
                    />
                  </div>
                )}

                {!otpSent && (
                  <Button
                    type="button"
                    onClick={handleRequestOtp}
                    disabled={isLoading}
                    className="w-full h-12 text-base font-semibold"
                  >
                    {isLoading ? "Sending OTP..." : "Send OTP"}
                  </Button>
                )}

                {otpSent && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold">Enter 6-digit OTP</Label>
                      <div className="flex justify-center">
                        <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                          <InputOTPGroup>
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                            <InputOTPSlot index={3} />
                            <InputOTPSlot index={4} />
                            <InputOTPSlot index={5} />
                          </InputOTPGroup>
                        </InputOTP>
                      </div>
                      <p className="text-xs text-muted-foreground text-center">
                        OTP auto-read supported on compatible devices.
                      </p>
                    </div>

                    <Button
                      type="button"
                      onClick={handleVerifyOtp}
                      disabled={isLoading || otp.length !== 6}
                      className="w-full h-12 text-base font-semibold"
                    >
                      {isLoading ? "Verifying..." : "Verify & Continue"}
                    </Button>

                    <div className="text-center">
                      {cooldown > 0 ? (
                        <p className="text-xs text-muted-foreground">Resend in {cooldown}s</p>
                      ) : (
                        <button
                          type="button"
                          className="text-xs font-semibold text-primary hover:underline"
                          onClick={handleRequestOtp}
                        >
                          Resend OTP
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded-xl px-3 py-2">
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}

                <div className="rounded-xl bg-[#FFF6EA] border border-primary/10 px-3 py-2">
                  <p className="text-xs text-muted-foreground leading-5">
                    Fast onboarding: login now, then we will ask only a few simple questions to recommend your best batch.
                  </p>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <div className="max-w-sm mx-auto mt-4 px-1">
          <div className="rounded-2xl bg-white/75 border border-primary/10 px-4 py-3 shadow-sm">
            <p className="text-sm font-semibold text-foreground flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-primary" />
              LearnGeeta Benefits
            </p>
            <p className="text-xs text-muted-foreground mt-1 leading-5">
              Live classes, progress tracking, mentor guidance, and structured sadhana in your preferred language.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

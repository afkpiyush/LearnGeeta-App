import { ArrowLeft, Mail, Phone, Sparkles } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";

interface RegistrationScreenProps {
  onNavigate?: (screen: string) => void;
}

export function RegistrationScreen({ onNavigate }: RegistrationScreenProps) {
  const goToAuth = (channel: "phone" | "email") => {
    localStorage.setItem("learngeeta_auth_channel", channel);
    if (onNavigate) {
      onNavigate("pre-login");
      return;
    }
    window.location.href = "/pre-login";
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#FFF6EA_0%,#FFFFFF_100%)] px-4 pt-6 pb-8">
      <div className="max-w-sm mx-auto">
        <button
          type="button"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          onClick={() => (onNavigate ? onNavigate("pre-login") : (window.location.href = "/pre-login"))}
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <Card className="mt-4 border-primary/10 shadow-[0_16px_36px_rgba(245,124,0,0.12)] overflow-hidden">
          <CardContent className="p-0">
            <div className="px-5 py-5 bg-gradient-to-r from-primary/10 via-[#FFE8CC] to-secondary/10 border-b border-primary/10">
              <p className="text-xs uppercase tracking-[0.12em] font-semibold text-primary">Unified Login + Signup</p>
              <h1 className="text-xl font-bold mt-1">One OTP flow for everyone</h1>
              <p className="text-sm text-muted-foreground mt-1 leading-6">
                No passwords. Verify with OTP and continue directly into your guided onboarding journey.
              </p>
            </div>

            <div className="p-5 space-y-3">
              <Button className="w-full h-12 text-base font-semibold" onClick={() => goToAuth("phone")}>
                <Phone className="w-4 h-4" /> Continue with Mobile Number
              </Button>

              <Button variant="outline" className="w-full h-12 text-base font-semibold" onClick={() => goToAuth("email")}>
                <Mail className="w-4 h-4" /> Continue with Email
              </Button>

              <div className="rounded-xl bg-[#FFF4E5] border border-primary/10 px-3 py-2 mt-3">
                <p className="text-xs text-muted-foreground leading-5">
                  <Sparkles className="w-3.5 h-3.5 inline mr-1 text-primary" />
                  We collect only essential details step by step to recommend your best batch and personalize learning.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

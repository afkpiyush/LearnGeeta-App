import { useNavigate } from "react-router";
import { AlertCircle, Home, ArrowLeft } from "lucide-react";

export function NotFoundScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="max-w-md w-full text-center">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center">
            <AlertCircle className="w-12 h-12 text-orange-600 dark:text-orange-400" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-foreground mb-3">
          404
        </h1>
        
        <h2 className="text-xl font-semibold text-foreground mb-3">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            <Home className="w-5 h-5" />
            Go to Home
          </button>

          <button
            onClick={() => navigate(-1)}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>

        {/* Help Text */}
        <p className="text-sm text-muted-foreground mt-8">
          Need help? Contact us at{" "}
          <a 
            href="mailto:support@learngeeta.com" 
            className="text-primary hover:underline"
          >
            support@learngeeta.com
          </a>
        </p>
      </div>
    </div>
  );
}

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { ZoomReminderBar, ZoomReminderStatus } from "../ZoomReminderBar";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { toast } from "sonner@2.0.3";

interface ZoomReminderDemoScreenProps {
  onBack: () => void;
}

export function ZoomReminderDemoScreen({ onBack }: ZoomReminderDemoScreenProps) {
  const [currentStatus, setCurrentStatus] = useState<ZoomReminderStatus>("upcoming");
  const [timeRemaining, setTimeRemaining] = useState("15:30");

  const handleJoinClick = () => {
    toast.success("Joining Zoom class!", {
      description: "Opening Zoom meeting room..."
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-primary text-white px-4 py-3 flex items-center gap-3">
        <button onClick={onBack} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold">Zoom Reminder Bar Demo</h1>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Current Status Display */}
        <Card>
          <CardHeader>
            <CardTitle>Current Status: {currentStatus}</CardTitle>
          </CardHeader>
          <CardContent>
            <ZoomReminderBar
              status={currentStatus}
              timeRemaining={timeRemaining}
              onJoinClick={handleJoinClick}
            />
          </CardContent>
        </Card>

        {/* Status Selector */}
        <Card>
          <CardHeader>
            <CardTitle>Select Status Variant</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant={currentStatus === "upcoming" ? "default" : "outline"}
              className="w-full"
              onClick={() => setCurrentStatus("upcoming")}
            >
              Upcoming Class
            </Button>
            <Button
              variant={currentStatus === "live" ? "default" : "outline"}
              className="w-full"
              onClick={() => setCurrentStatus("live")}
            >
              Live Now
            </Button>
            <Button
              variant={currentStatus === "none" ? "default" : "outline"}
              className="w-full"
              onClick={() => setCurrentStatus("none")}
            >
              No Classes
            </Button>
            <Button
              variant={currentStatus === "muted" ? "default" : "outline"}
              className="w-full"
              onClick={() => setCurrentStatus("muted")}
            >
              Reminders Muted
            </Button>
          </CardContent>
        </Card>

        {/* Time Remaining Controls */}
        {currentStatus === "upcoming" && (
          <Card>
            <CardHeader>
              <CardTitle>Time Remaining</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setTimeRemaining("00:30")}
                >
                  30 seconds
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setTimeRemaining("05:00")}
                >
                  5 minutes
                </Button>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setTimeRemaining("15:30")}
                >
                  15 minutes
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setTimeRemaining("30:00")}
                >
                  30 minutes
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* All Variants Preview */}
        <Card>
          <CardHeader>
            <CardTitle>All Variants Preview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-muted-foreground">Upcoming</p>
              <ZoomReminderBar
                status="upcoming"
                timeRemaining="15:30"
                onJoinClick={handleJoinClick}
              />
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-muted-foreground">Live Now</p>
              <ZoomReminderBar
                status="live"
                onJoinClick={handleJoinClick}
              />
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-muted-foreground">No Classes</p>
              <ZoomReminderBar
                status="none"
              />
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-muted-foreground">Reminders Muted</p>
              <ZoomReminderBar
                status="muted"
              />
            </div>
          </CardContent>
        </Card>

        {/* Implementation Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Implementation Notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="bg-accent/30 rounded-lg p-3">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="font-semibold text-foreground">Usage:</span> Add to any screen via MobileLayout props:
              </p>
              <pre className="mt-2 text-xs bg-muted p-2 rounded overflow-x-auto">
{`<MobileLayout
  showZoomReminder={true}
  zoomReminderStatus="upcoming"
  zoomReminderTime="15:30"
  onZoomJoinClick={handleJoin}
>
  {/* Content */}
</MobileLayout>`}
              </pre>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Status Variants:</h4>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li><span className="font-mono text-xs bg-muted px-1 rounded">upcoming</span> - Show countdown timer</li>
                <li><span className="font-mono text-xs bg-muted px-1 rounded">live</span> - Class is active now</li>
                <li><span className="font-mono text-xs bg-muted px-1 rounded">none</span> - No upcoming classes</li>
                <li><span className="font-mono text-xs bg-muted px-1 rounded">muted</span> - User disabled reminders</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Colors:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-[#FF7B00]"></span>
                  <span>Upcoming: #FF7B00 (Saffron)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-[#2ECC71]"></span>
                  <span>Live: #2ECC71 (Green)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-[#E5E7EB]"></span>
                  <span>None: #E5E7EB (Grey)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded bg-[#9CA3AF]"></span>
                  <span>Muted: #9CA3AF (Grey)</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

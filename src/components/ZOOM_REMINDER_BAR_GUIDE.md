# ZoomReminderBar Component Guide

## Overview
The `ZoomReminderBar` is a reusable horizontal reminder bar component designed for the LearnGeeta mobile app. It displays class reminders and allows users to quickly join Zoom meetings.

## Component Location
- **File**: `/components/ZoomReminderBar.tsx`
- **Integration**: Via `MobileLayout` component

## Features
- **Sticky positioning** below the top header
- **4 status variants**: upcoming, live, none, muted
- **Responsive design** with proper mobile optimization
- **Interactive states**: hover and tap effects
- **Accessibility**: proper contrast ratios and keyboard support

## Usage

### Basic Usage in Screens

```tsx
import { MobileLayout } from "../MobileLayout";

export function YourScreen() {
  return (
    <MobileLayout
      activeTab={activeTab}
      onTabChange={onTabChange}
      // ... other props
      
      // Zoom Reminder Bar props
      showZoomReminder={true}
      zoomReminderStatus="upcoming"
      zoomReminderTime="15:30"
      zoomUrl="https://zoom.us/j/123456789"
      onZoomJoinClick={() => {
        // Handle join class action
        navigateToJoinClass();
      }}
    >
      {/* Your screen content */}
    </MobileLayout>
  );
}
```

### Direct Component Usage

```tsx
import { ZoomReminderBar } from "./components/ZoomReminderBar";

<ZoomReminderBar
  status="upcoming"
  timeRemaining="15:30"
  zoomUrl="https://zoom.us/j/123456789"
  onJoinClick={() => console.log("Join clicked")}
/>
```

## Props

### ZoomReminderBar Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `status` | `"upcoming" \| "live" \| "none" \| "muted"` | Required | Current status of the class reminder |
| `timeRemaining` | `string` | `"00:30"` | Time remaining until class starts (format: "MM:SS" or "HH:MM") |
| `className` | `string` | `""` | Additional CSS classes |
| `zoomUrl` | `string` | `undefined` | Zoom meeting URL (optional) |
| `onJoinClick` | `() => void` | `undefined` | Callback when user clicks to join |

### MobileLayout Props (Zoom-related)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showZoomReminder` | `boolean` | `false` | Whether to show the Zoom reminder bar |
| `zoomReminderStatus` | `ZoomReminderStatus` | `"none"` | Status variant to display |
| `zoomReminderTime` | `string` | `undefined` | Time remaining until class |
| `zoomUrl` | `string` | `undefined` | Zoom meeting URL |
| `onZoomJoinClick` | `() => void` | `undefined` | Join class callback |

## Status Variants

### 1. Upcoming (`status="upcoming"`)
- **Background**: `#FF7B00` (Saffron orange)
- **Text**: White
- **Message**: "Join Class in {timeRemaining} • Zoom"
- **Interactive**: Yes
- **Use case**: When a class is scheduled to start soon

### 2. Live (`status="live"`)
- **Background**: `#2ECC71` (Green)
- **Text**: White
- **Message**: "Class Live Now • Join on Zoom"
- **Interactive**: Yes
- **Use case**: When a class is currently in progress

### 3. None (`status="none"`)
- **Background**: `#E5E7EB` (Neutral grey)
- **Text**: `#6B7280` (Grey text)
- **Message**: "No classes scheduled"
- **Interactive**: No
- **Use case**: When there are no upcoming classes

### 4. Muted (`status="muted"`)
- **Background**: `#9CA3AF` (Grey)
- **Text**: White
- **Message**: "Reminders muted"
- **Interactive**: No
- **Use case**: When user has muted class reminders

## Layout Specifications

- **Height**: 36px (fixed)
- **Padding**: 16px horizontal
- **Gap between items**: 8px
- **Font**: Inter, 13px, weight 500
- **Letter spacing**: 0.2px
- **Icon size**: 16x16px
- **Corner radius**: 0px (flat bar)

## Positioning

The ZoomReminderBar is positioned:
- **Below**: TopBar (64px from top)
- **Sticky**: Stays at top when scrolling
- **Z-index**: 40 (below TopBar which is z-50)
- **Full width**: 100% of container

## Interaction States

### Default State
- Background color according to status variant
- Full opacity

### Hover State (Desktop)
- Opacity: 90%
- Transition: 200ms

### Active/Tap State
- Opacity: 80%
- Transition: 200ms

### Disabled State (none/muted)
- No hover effects
- Cursor: default

## Integration with Supabase

### Database Schema
The component can integrate with the `class_batches` table:

```sql
-- Fetch next upcoming class
SELECT 
  batch_id,
  batch_name,
  next_start_time,
  zoom_meeting_url
FROM class_batches
WHERE next_start_time > NOW()
  AND status = 'active'
ORDER BY next_start_time ASC
LIMIT 1;
```

### React Hook Example

```tsx
import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase/client";

export function useUpcomingClass(userId: string) {
  const [classData, setClassData] = useState(null);
  const [status, setStatus] = useState("none");
  const [timeRemaining, setTimeRemaining] = useState("00:00");

  useEffect(() => {
    async function fetchUpcomingClass() {
      const { data } = await supabase
        .from("class_batches")
        .select("*")
        .gt("next_start_time", new Date().toISOString())
        .eq("status", "active")
        .order("next_start_time", { ascending: true })
        .limit(1)
        .single();

      if (data) {
        setClassData(data);
        
        // Calculate time remaining
        const now = new Date();
        const startTime = new Date(data.next_start_time);
        const diff = startTime.getTime() - now.getTime();
        
        if (diff <= 0) {
          setStatus("live");
        } else if (diff <= 30 * 60 * 1000) { // 30 minutes
          setStatus("upcoming");
          const minutes = Math.floor(diff / 60000);
          const seconds = Math.floor((diff % 60000) / 1000);
          setTimeRemaining(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
        } else {
          setStatus("none");
        }
      }
    }

    fetchUpcomingClass();
    const interval = setInterval(fetchUpcomingClass, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [userId]);

  return { classData, status, timeRemaining };
}
```

### Usage with Hook

```tsx
export function HomeScreen({ userProfile }) {
  const { classData, status, timeRemaining } = useUpcomingClass(userProfile?.profile_id);

  return (
    <MobileLayout
      showZoomReminder={status !== "none"}
      zoomReminderStatus={status}
      zoomReminderTime={timeRemaining}
      zoomUrl={classData?.zoom_meeting_url}
      onZoomJoinClick={() => {
        // Navigate to class room
        onNavigate('class-audio-room');
      }}
    >
      {/* Screen content */}
    </MobileLayout>
  );
}
```

## Accessibility

- **Contrast ratio**: 4.5:1 or higher for all text
- **Interactive area**: Full bar is tappable (36px height meets minimum touch target)
- **Keyboard accessible**: Button element with proper focus states
- **Semantic HTML**: Uses `<button>` element with proper disabled state
- **Screen readers**: Clear text labels for all states

## Customization

### With Gradient Background

For the "upcoming" status, you can use a gradient variant:

```tsx
import { ZoomReminderBarWithGradient } from "./components/ZoomReminderBar";

<ZoomReminderBarWithGradient
  status="upcoming"
  useGradient={true}
  timeRemaining="15:30"
  onJoinClick={handleJoinClass}
/>
```

The gradient goes from `#FF8800` to `#FF6B00` (left to right).

### Custom Styling

```tsx
<ZoomReminderBar
  status="upcoming"
  className="shadow-lg rounded-b-lg"
  timeRemaining="15:30"
/>
```

## Examples

### Example 1: Home Screen with Upcoming Class

```tsx
<MobileLayout
  showZoomReminder={true}
  zoomReminderStatus="upcoming"
  zoomReminderTime="15:30"
  onZoomJoinClick={() => navigateToClass()}
>
  <HomeScreenContent />
</MobileLayout>
```

### Example 2: Classes Screen with Live Class

```tsx
<MobileLayout
  showZoomReminder={true}
  zoomReminderStatus="live"
  zoomUrl="https://zoom.us/j/123456789"
  onZoomJoinClick={() => window.open(zoomUrl, '_blank')}
>
  <ClassesScreenContent />
</MobileLayout>
```

### Example 3: Conditional Display

```tsx
const isAuthenticated = !!userProfile;
const hasReminders = userSettings?.reminders_enabled;

<MobileLayout
  showZoomReminder={isAuthenticated && hasReminders}
  zoomReminderStatus={hasReminders ? "upcoming" : "muted"}
  zoomReminderTime="10:00"
>
  <ScreenContent />
</MobileLayout>
```

## Best Practices

1. **Only show for authenticated users**: Don't display for guest users
2. **Update time dynamically**: Use a timer to update countdown every minute
3. **Hide when status is "none"**: Use `showZoomReminder` conditionally
4. **Provide feedback**: Show toast/notification when user clicks join
5. **Handle errors**: Gracefully handle missing Zoom URLs
6. **Test all variants**: Ensure all 4 status variants display correctly
7. **Responsive design**: Component is mobile-first and works on all screen sizes

## Screens to Integrate

The ZoomReminderBar should appear on:
- ✅ Home Screen
- ✅ My Account Screen
- ✅ Classes Screen
- ✅ Practice Hub Screen
- ✅ Library Screen
- ✅ Calendar Screen
- ✅ Workshops Screen
- ✅ Routine Screen

Screens where it should NOT appear:
- Login/Registration screens
- Onboarding screens
- Modal/overlay screens
- Settings screens

## Testing Checklist

- [ ] Upcoming status displays correctly with countdown
- [ ] Live status shows green background
- [ ] None status shows grey background (or hidden)
- [ ] Muted status displays correctly
- [ ] Click handler fires on upcoming/live status
- [ ] No click handler on none/muted status
- [ ] Zoom icon displays properly
- [ ] Chevron only shows for clickable states
- [ ] Sticky positioning works when scrolling
- [ ] Mobile touch targets are adequate (36px)
- [ ] Contrast ratios meet WCAG standards
- [ ] Component works with and without MobileLayout

## Troubleshooting

### Bar not appearing
- Check `showZoomReminder` is true
- Verify `zoomReminderStatus` is not "none"
- Ensure user is authenticated (if conditional)

### Sticky position not working
- Check parent container doesn't have `overflow: hidden`
- Verify z-index hierarchy (TopBar: 50, ZoomBar: 40)

### Click not working
- Ensure status is "upcoming" or "live"
- Check `onJoinClick` callback is provided
- Verify button is not disabled

## Future Enhancements

1. **Animation**: Pulse effect for "live" status
2. **Sound**: Notification sound 5 minutes before class
3. **Countdown timer**: Live updating countdown
4. **Swipe to dismiss**: Temporarily hide the bar
5. **Custom messages**: Support for dynamic class names
6. **Multiple classes**: Show next class after current one ends
7. **Settings integration**: Respect user notification preferences

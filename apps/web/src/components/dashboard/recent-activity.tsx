import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, LogIn, UserCog } from "lucide-react";

// Dummy activity feed — real version will read from an activity log table
// once we decide whether that's worth the write overhead on every action.
const activity = [
  { icon: UploadCloud, text: "Uploaded Q3-financials.pdf", time: "2 hours ago" },
  { icon: UserCog, text: "Updated profile information", time: "1 day ago" },
  { icon: LogIn, text: "Logged in from a new device", time: "3 days ago" },
];

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activity.map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-100 text-muted">
              <item.icon className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm text-foreground">{item.text}</p>
              <p className="text-xs text-muted">{item.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

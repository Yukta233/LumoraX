import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

// Dummy numbers for phase 1 — swap for a real aggregate query once
// documents carry enough volume to make the number meaningful.
export function StorageUsed() {
  const usedGb = 2.4;
  const totalGb = 10;
  const percent = Math.round((usedGb / totalGb) * 100);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Storage used</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-medium text-foreground">{usedGb} GB used</span>
          <span className="text-muted">of {totalGb} GB</span>
        </div>
        <Progress value={percent} className="mt-3" />
        <p className="mt-2 text-xs text-muted">{100 - percent}% remaining on the free plan</p>
      </CardContent>
    </Card>
  );
}

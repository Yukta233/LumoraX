import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { initials } from "@/lib/utils";
import { User } from "@/lib/types";

export function ProfileSummary({ user }: { user: User }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center gap-4">
        <Avatar className="h-12 w-12">
          <AvatarImage src={user.avatarUrl ?? undefined} alt={user.name} />
          <AvatarFallback>{initials(user.name)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium text-foreground">{user.name}</p>
          <p className="text-sm text-muted">{user.email}</p>
          {user.company && <p className="text-xs text-muted">{user.company}</p>}
        </div>
      </CardContent>
    </Card>
  );
}

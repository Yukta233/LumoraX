import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud, FileText, User } from "lucide-react";

const actions = [
  { label: "Upload a document", href: "/upload", icon: UploadCloud },
  { label: "View all documents", href: "/documents", icon: FileText },
  { label: "Edit your profile", href: "/profile", icon: User },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick actions</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {actions.map((action) => (
          <Button key={action.href} variant="secondary" className="justify-start" asChild>
            <Link href={action.href}>
              <action.icon className="h-4 w-4 text-primary" />
              {action.label}
            </Link>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}

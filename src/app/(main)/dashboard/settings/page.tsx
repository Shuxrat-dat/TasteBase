import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { Separator } from "@/components/ui/separator";
import { ProfileForm } from "@/features/profile/components/profile-form";
import { auth } from "@/lib/auth";
import { getUserById } from "@/services/user.service";
import { formatDate } from "@/utils/format";

export const metadata: Metadata = {
  title: "Настройки профиля",
};

export default async function SettingsPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const user = await getUserById(session.user.id);
  if (!user) redirect("/login");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Настройки</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          С нами с {formatDate(user.createdAt)}
        </p>
      </div>

      <Separator />

      <ProfileForm user={user} />
    </div>
  );
}

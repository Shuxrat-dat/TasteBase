"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { useUpdateProfile } from "../hooks/use-update-profile";
import { profileSchema, type ProfileValues } from "../schemas";
import { AvatarUpload } from "./avatar-upload";

interface ProfileFormProps {
  user: {
    name: string;
    email: string;
    bio: string | null;
    avatarUrl: string | null;
  };
}

export function ProfileForm({ user }: ProfileFormProps) {
  const updateProfile = useUpdateProfile();

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isDirty },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      bio: user.bio ?? "",
      avatarUrl: user.avatarUrl,
    },
  });

  const currentName = watch("name") || user.name;

  return (
    <form
      onSubmit={handleSubmit((values) => updateProfile.mutate(values))}
      className="max-w-lg space-y-6"
      noValidate
    >
      <Controller
        control={control}
        name="avatarUrl"
        render={({ field }) => (
          <AvatarUpload name={currentName} value={field.value ?? null} onChange={field.onChange} />
        )}
      />

      <div className="space-y-2">
        <Label htmlFor="name">Имя</Label>
        <Input id="name" {...register("name")} />
        {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" value={user.email} disabled />
        <p className="text-xs text-muted-foreground">Email нельзя изменить</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bio">О себе</Label>
        <Textarea
          id="bio"
          rows={3}
          placeholder="Пара слов о том, что вы любите готовить"
          {...register("bio")}
        />
        {errors.bio && <p className="text-sm text-destructive">{errors.bio.message}</p>}
      </div>

      <Button type="submit" disabled={updateProfile.isPending || !isDirty}>
        {updateProfile.isPending && <Loader2 className="animate-spin" />}
        Сохранить
      </Button>
    </form>
  );
}

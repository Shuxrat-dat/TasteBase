"use client";

import { Camera, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ALLOWED_IMAGE_TYPES, MAX_UPLOAD_SIZE } from "@/constants";
import { uploadImage } from "@/features/recipes/api";

interface AvatarUploadProps {
  name: string;
  value: string | null;
  onChange: (url: string | null) => void;
}

export function AvatarUpload({ name, value, onChange }: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const upload = async (file: File) => {
    if (!ALLOWED_IMAGE_TYPES[file.type] || file.size > MAX_UPLOAD_SIZE) {
      toast.error("Нужно изображение JPG, PNG или WebP до 4 МБ");
      return;
    }

    setIsUploading(true);
    try {
      const { url } = await uploadImage(file);
      onChange(url);
    } catch {
      toast.error("Не удалось загрузить аватар");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex items-center gap-4">
      <div className="relative">
        <Avatar className="h-20 w-20">
          <AvatarImage src={value ?? undefined} alt={name} />
          <AvatarFallback className="text-xl">{name.charAt(0)}</AvatarFallback>
        </Avatar>
        {isUploading && (
          <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40">
            <Loader2 className="h-5 w-5 animate-spin text-white" />
          </div>
        )}
      </div>

      <div className="space-x-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isUploading}
          onClick={() => inputRef.current?.click()}
        >
          <Camera />
          Сменить фото
        </Button>
        {value && (
          <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null)}>
            Удалить
          </Button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) upload(file);
          event.target.value = "";
        }}
      />
    </div>
  );
}

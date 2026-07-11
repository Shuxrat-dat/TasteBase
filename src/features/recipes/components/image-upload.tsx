"use client";

import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ALLOWED_IMAGE_TYPES, MAX_UPLOAD_SIZE } from "@/constants";

import { ApiError, uploadImage } from "../api";

interface ImageUploadProps {
  value: string | null;
  onChange: (url: string | null) => void;
}

export function ImageUpload({ value, onChange }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFile = async (file: File) => {
    if (!ALLOWED_IMAGE_TYPES[file.type]) {
      toast.error("Поддерживаются только JPG, PNG и WebP");
      return;
    }
    if (file.size > MAX_UPLOAD_SIZE) {
      toast.error("Файл слишком большой — максимум 4 МБ");
      return;
    }

    setIsUploading(true);
    try {
      const { url } = await uploadImage(file);
      onChange(url);
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Не удалось загрузить изображение");
    } finally {
      setIsUploading(false);
    }
  };

  if (value) {
    return (
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border">
        <Image src={value} alt="Превью" fill sizes="640px" className="object-cover" unoptimized />
        <Button
          type="button"
          variant="destructive"
          size="icon"
          className="absolute right-3 top-3"
          onClick={() => onChange(null)}
          aria-label="Удалить изображение"
        >
          <Trash2 />
        </Button>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        disabled={isUploading}
        onClick={() => inputRef.current?.click()}
        className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground disabled:opacity-60"
      >
        {isUploading ? (
          <Loader2 className="h-8 w-8 animate-spin" />
        ) : (
          <>
            <ImagePlus className="h-8 w-8" />
            <span className="text-sm">Загрузить фото блюда</span>
            <span className="text-xs">JPG, PNG или WebP до 4 МБ</span>
          </>
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) handleFile(file);
          event.target.value = "";
        }}
      />
    </>
  );
}

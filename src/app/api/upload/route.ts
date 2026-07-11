import { mkdir, writeFile } from "fs/promises";
import { NextResponse, type NextRequest } from "next/server";
import path from "path";

import { ALLOWED_IMAGE_TYPES, MAX_UPLOAD_SIZE } from "@/constants";
import { handleRouteError, jsonError, unauthorized } from "@/lib/api-helpers";
import { auth } from "@/lib/auth";

// NOTE: files are stored locally for simplicity; swap this for S3/UploadThing in production
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session) return unauthorized();

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return jsonError("Файл не передан", 400);
    }

    const extension = ALLOWED_IMAGE_TYPES[file.type];
    if (!extension) {
      return jsonError("Поддерживаются только JPG, PNG и WebP", 415);
    }

    if (file.size > MAX_UPLOAD_SIZE) {
      return jsonError("Файл слишком большой — максимум 4 МБ", 413);
    }

    const fileName = `${crypto.randomUUID()}.${extension}`;

    await mkdir(UPLOAD_DIR, { recursive: true });
    await writeFile(path.join(UPLOAD_DIR, fileName), Buffer.from(await file.arrayBuffer()));

    return NextResponse.json({ url: `/uploads/${fileName}` }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}

import { hash } from "bcryptjs";
import { NextResponse, type NextRequest } from "next/server";

import { registerSchema } from "@/features/auth/schemas";
import { handleRouteError, jsonError } from "@/lib/api-helpers";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password } = registerSchema.parse(body);

    const existing = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existing) {
      return jsonError("Пользователь с таким email уже зарегистрирован", 409);
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash: await hash(password, 12),
      },
      select: { id: true, email: true },
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}

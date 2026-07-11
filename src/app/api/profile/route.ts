import { NextResponse, type NextRequest } from "next/server";

import { profileSchema } from "@/features/profile/schemas";
import { handleRouteError, unauthorized } from "@/lib/api-helpers";
import { auth } from "@/lib/auth";
import { updateUserProfile } from "@/services/user.service";

export async function PATCH(request: NextRequest) {
  const session = await auth();
  if (!session) return unauthorized();

  try {
    const data = profileSchema.parse(await request.json());

    const user = await updateUserProfile(session.user.id, {
      name: data.name,
      bio: data.bio || null,
      avatarUrl: data.avatarUrl ?? null,
    });

    return NextResponse.json(user);
  } catch (error) {
    return handleRouteError(error);
  }
}

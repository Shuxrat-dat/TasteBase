import { NextResponse, type NextRequest } from "next/server";

import { handleRouteError, notFound, unauthorized } from "@/lib/api-helpers";
import { auth } from "@/lib/auth";
import { toggleFavorite } from "@/services/favorite.service";

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session) return unauthorized();

  try {
    const { id } = await params;
    const result = await toggleFavorite(session.user.id, id);

    if (!result) return notFound("Рецепт не найден");

    return NextResponse.json(result);
  } catch (error) {
    return handleRouteError(error);
  }
}

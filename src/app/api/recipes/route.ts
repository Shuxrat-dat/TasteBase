import { NextResponse, type NextRequest } from "next/server";

import { recipeFormSchema, recipeQuerySchema } from "@/features/recipes/schemas";
import { handleRouteError, unauthorized } from "@/lib/api-helpers";
import { auth } from "@/lib/auth";
import { createRecipe, listRecipes } from "@/services/recipe.service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    const query = recipeQuerySchema.parse(Object.fromEntries(request.nextUrl.searchParams));

    const result = await listRecipes(query, session?.user.id);

    return NextResponse.json(result);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session) return unauthorized();

  try {
    const data = recipeFormSchema.parse(await request.json());
    const recipe = await createRecipe(session.user.id, data);

    return NextResponse.json(recipe, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}

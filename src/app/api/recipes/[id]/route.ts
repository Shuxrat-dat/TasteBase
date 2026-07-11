import { NextResponse, type NextRequest } from "next/server";

import { recipeFormSchema } from "@/features/recipes/schemas";
import { forbidden, handleRouteError, notFound, unauthorized } from "@/lib/api-helpers";
import { auth } from "@/lib/auth";
import {
  deleteRecipe,
  findRecipeOwner,
  getRecipeById,
  updateRecipe,
} from "@/services/recipe.service";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const session = await auth();

    const recipe = await getRecipeById(id, session?.user.id);
    if (!recipe) return notFound("Рецепт не найден");

    return NextResponse.json(recipe);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  const session = await auth();
  if (!session) return unauthorized();

  try {
    const { id } = await params;

    const owner = await findRecipeOwner(id);
    if (!owner) return notFound("Рецепт не найден");
    if (owner.authorId !== session.user.id) return forbidden();

    const data = recipeFormSchema.partial().parse(await request.json());
    const recipe = await updateRecipe(id, data);

    return NextResponse.json(recipe);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  const session = await auth();
  if (!session) return unauthorized();

  try {
    const { id } = await params;

    const owner = await findRecipeOwner(id);
    if (!owner) return notFound("Рецепт не найден");
    if (owner.authorId !== session.user.id) return forbidden();

    await deleteRecipe(id);

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return handleRouteError(error);
  }
}

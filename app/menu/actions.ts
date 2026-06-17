"use server";

import { revalidatePath } from "next/cache";

import { menuService } from "@/lib/services/menu-service";
import { redirect } from "next/navigation";

export async function createMenuItemAction(
  formData: FormData
) {
  const name =
    String(formData.get("name")) || "";

  const category =
    String(formData.get("category")) || "";

  const price = Number(
    formData.get("price")
  );

  await menuService.create({
    name,
    category,
    price,
  });

  revalidatePath("/menu");
}

export async function deleteMenuItemAction(
  formData: FormData
) {
  const id = Number(
    formData.get("id")
  );

  await menuService.delete(id);

  revalidatePath("/menu");
}

export async function updateMenuItemAction(
  formData: FormData
) {
  const id = Number(
    formData.get("id")
  );

  const name =
    String(formData.get("name")) || "";

  const category =
    String(formData.get("category")) || "";

  const price = Number(
    formData.get("price")
  );

  await menuService.update(id, {
    name,
    category,
    price,
  });

  revalidatePath("/menu");
  redirect("/menu");
}
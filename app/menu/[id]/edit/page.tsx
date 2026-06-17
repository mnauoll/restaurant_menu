import Link from "next/link";
import { notFound } from "next/navigation";

import { menuService } from "@/lib/services/menu-service";

import { updateMenuItemAction } from "../../actions";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditMenuPage({
  params,
}: Props) {
  const { id } = await params;

  const item =
    await menuService.getById(+id);

  if (!item) {
    notFound();
  }

  return (
    <main className="max-w-xl mx-auto bg-white shadow-lg rounded-3xl p-8 space-y-4">
      <h2 className="text-3xl font-bold text-pink-700">
         Edit Dish #{item.id}
      </h2>

      <form
        action={updateMenuItemAction}
        className="flex flex-col gap-3 max-w-md"
      >
        <input
          type="hidden"
          name="id"
          value={item.id}
        />

        <div>
          <label className="block text-sm">
            Dish Name
          </label>

          <input
            name="name"
            defaultValue={item.name}
            className="border px-2 py-1 w-full rounded"
            required
          />
        </div>

        <div>
          <label className="block text-sm">
            Category
          </label>

          <select
  name="category"
  defaultValue={item.category}
  className="border border-pink-200 px-3 py-2 rounded-xl w-full"
  required
>
  <option value="Main Course">Main Course</option>
  <option value="Appetizer">Appetizer</option>
  <option value="Soup">Soup</option>
  <option value="Dessert">Dessert</option>
  <option value="Drink">Drink</option>
  <option value="Vegan">Vegan</option>
  <option value="Kids Menu">Kids Menu</option>
  <option value="Seafood">Seafood</option>
  <option value="Pizza">Pizza</option>
</select>
        </div>

        <div>
          <label className="block text-sm">
            Price
          </label>

          <input
            name="price"
            type="number"
            step="0.01"
            defaultValue={item.price}
            className="border px-2 py-1 w-full rounded"
            required
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-pink-200 text-pink-900 border border-pink-300 px-4 py-2 rounded-xl hover:bg-pink-300 transition"
          >
            Save
          </button>

          <Link
            href="/menu"
            className="bg-pink-200 text-pink-900 border border-pink-300 px-4 py-2 rounded-xl hover:bg-pink-300 transition"
          >
            Cancel
          </Link>
        </div>
      </form>
    </main>
  );
}
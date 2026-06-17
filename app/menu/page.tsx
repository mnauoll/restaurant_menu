import { menuService } from "@/lib/services/menu-service";
import { createMenuItemAction, deleteMenuItemAction } from "./actions";
import Link from "next/link";

type Props = {
  searchParams: Promise<{
    search?: string;
    category?: string;
    sort?: string;
  }>;
};

export default async function MenuPage({ searchParams }: Props) {
  const params = await searchParams;

  const search = params.search?.toLowerCase() ?? "";

  const category = params.category ?? "";

  const sort = params.sort ?? "";

  const allItems = await menuService.getAll();

  const items = allItems
    .filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(search);

      const matchesCategory = !category || item.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "lowest") {
        return a.price - b.price;
      } else if (sort === "highest") {
        return b.price - a.price;
      }
      return 0;
    });

  return (
    <main className="max-w-5xl mx-auto bg-white shadow-lg rounded-3xl p-8 space-y-6">
      <h2 className="text-4xl font-bold text-pink-700 text-center">
        Restaurant Menu
      </h2>

      <p className="text-pink-600 font-medium">Find your favorite dish!</p>

      <div className="flex gap-4 justify-between">
        <form method="GET" className="flex gap-2">
          <input
            type="text"
            name="search"
            placeholder="Search dish..."
            defaultValue={search}
            className="border px-2 py-1 rounded"
          />
          <select
            name="category"
            defaultValue={category}
            className="border border-pink-200 px-3 py-2 rounded-xl"
          >
            <option value="">All Categories</option>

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

          <button
            type="submit"
            className="bg-pink-200 text-pink-900 border border-pink-300 px-4 py-2 rounded-xl hover:bg-pink-300 transition"
          >
            Search
          </button>
        </form>

        <form method="GET" className="flex gap-2">
          <input type="hidden" name="search" value={search} />
          <input type="hidden" name="category" value={category} />
          <select
            name="sort"
            defaultValue={sort}
            className="border border-pink-200 px-3 py-2 rounded-xl"
          >
            <option value="">Sort by</option>

            <option value="lowest">Lowest Price</option>

            <option value="highest">Highest Price</option>
          </select>

          <button
            type="submit"
            className="bg-pink-200 text-pink-900 border border-pink-300 px-4 py-2 rounded-xl hover:bg-pink-300 transition"
          >
            Sort
          </button>
        </form>
      </div>

      <form action={createMenuItemAction} className="flex flex-wrap gap-3">
        <input
          name="name"
          placeholder="Dish name"
          className="border border-pink-200 px-3 py-2 rounded-xl focus:outline-none focus:border-pink-400"
          required
        />

        <select
          name="category"
          className="border border-pink-200 px-3 py-2 rounded-xl"
          required
        >
          <option value="">Select category</option>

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

        <input
          name="price"
          type="number"
          step="0.01"
          placeholder="Price"
          className="border border-pink-200 px-3 py-2 rounded-xl focus:outline-none focus:border-pink-400"
          required
        />

        <button
          type="submit"
          className="bg-pink-200 text-pink-900 border border-pink-300 px-4 py-2 rounded-xl hover:bg-pink-300 transition"
        >
          Add Dish
        </button>
      </form>

      <table className="w-full overflow-hidden rounded-2xl">
        <thead>
          <tr>
            <th className="bg-pink-200 text-pink-900 px-4 py-3 text-center">
              ID
            </th>

            <th className="bg-pink-200 text-pink-900 px-4 py-3 text-center">
              Name
            </th>

            <th className="bg-pink-200 text-pink-900 px-4 py-3 text-center">
              Category
            </th>

            <th className="bg-pink-200 text-pink-900 px-4 py-3 text-center">
              Price
            </th>

            <th className="bg-pink-200 text-pink-900 px-4 py-3 text-center">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td className="border px-4 py-2">
                <Link href={`/menu/${item.id}/edit`} className="underline">
                  {item.id}
                </Link>
              </td>

              <td className="border-b border-pink-100 px-4 py-3">
                {item.name}
              </td>

              <td className="border-b border-pink-100 px-4 py-3 text-center">
                {item.category}
              </td>

              <td className="border-b border-pink-100 px-4 py-3 text-center">
                {item.price} PLN
              </td>

              <td className="border-b border-pink-100 px-4 py-3 text-center">
                <form action={deleteMenuItemAction}>
                  <input type="hidden" name="id" value={item.id} />

                  <button
                    type="submit"
                    className="bg-pink-200 text-pink-900 border border-pink-300 px-4 py-2 rounded-xl hover:bg-pink-300 transition"
                  >
                    Delete
                  </button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

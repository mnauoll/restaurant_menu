import { getDb } from "@/lib/db/database";
import { initDb } from "@/lib/db/init";

import {
  MenuItem,
  MenuItemInput,
} from "@/lib/models/menu-item";

class MenuService {
  async getAll(): Promise<MenuItem[]> {
    await initDb();

    const db = await getDb();

    return db.all<MenuItem[]>(
      "SELECT * FROM menu_items ORDER BY id"
    );
  }

  async getById(
    id: number
  ): Promise<MenuItem | undefined> {
    await initDb();

    const db = await getDb();

    return db.get<MenuItem>(
      "SELECT * FROM menu_items WHERE id = ?",
      [id]
    );
  }

  async create(
    input: MenuItemInput
  ): Promise<MenuItem> {
    await initDb();

    const db = await getDb();

    const result = await db.run(
      `
      INSERT INTO menu_items
      (name, category, price)
      VALUES (?, ?, ?)
      `,
      [
        input.name,
        input.category,
        input.price,
      ]
    );

    return {
      id: result.lastID!,
      ...input,
    };
  }

  async update(
    id: number,
    input: MenuItemInput
  ): Promise<void> {
    await initDb();

    const db = await getDb();

    await db.run(
      `
      UPDATE menu_items
      SET name = ?, category = ?, price = ?
      WHERE id = ?
      `,
      [
        input.name,
        input.category,
        input.price,
        id,
      ]
    );
  }

  async delete(id: number): Promise<void> {
    await initDb();

    const db = await getDb();

    await db.run(
      "DELETE FROM menu_items WHERE id = ?",
      [id]
    );
  }
}

export const menuService =
  new MenuService();
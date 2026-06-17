import sqlite3 from "sqlite3";
import { open } from "sqlite";

export async function getDb() {
  return open({
    filename: "./restaurant.db",
    driver: sqlite3.Database,
  });
}
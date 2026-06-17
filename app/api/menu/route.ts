import { NextRequest, NextResponse } from "next/server";

import { menuService } from "@/lib/services/menu-service";

export async function GET() {
  const items = await menuService.getAll();

  return NextResponse.json(items);
}

export async function POST(
  request: NextRequest
) {
  const body = await request.json();

  const item = await menuService.create({
    name: body.name,
    category: body.category,
    price: Number(body.price),
  });

  return NextResponse.json(item, {
    status: 201,
  });
}
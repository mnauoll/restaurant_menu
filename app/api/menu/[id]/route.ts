import { NextRequest, NextResponse } from "next/server";

import { menuService } from "@/lib/services/menu-service";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  request: NextRequest,
  { params }: Props
) {
  const { id } = await params;

  const item =
    await menuService.getById(Number(id));

  if (!item) {
    return NextResponse.json(
      { error: "Item not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(item);
}

export async function PUT(
  request: NextRequest,
  { params }: Props
) {
  const { id } = await params;

  const body = await request.json();

  await menuService.update(Number(id), {
    name: body.name,
    category: body.category,
    price: Number(body.price),
  });

  return NextResponse.json({
    success: true,
  });
}

export async function DELETE(
  request: NextRequest,
  { params }: Props
) {
  const { id } = await params;

  await menuService.delete(Number(id));

  return NextResponse.json({
    success: true,
  });
}

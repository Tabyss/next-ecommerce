import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function GET(req: Request) {
  const { search, category, sortKey, sortOrder, page, limit } = Object.fromEntries(
    new URL(req.url).searchParams
  ) as Record<string, string>;

  const pageNumber = Number(page) || 1;
  const itemsPerPage = Number(limit) || 5;
  const skip = (pageNumber - 1) * itemsPerPage;

  // Build Prisma where filter
  const where: any = {};
  if (search) where.name = { contains: search, mode: "insensitive" };
  if (category) where.category = category;

  const orderBy: any = {};
  if (sortKey) orderBy[sortKey] = sortOrder || "asc";

  const [total, products] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({
      where,
      orderBy,
      skip,
      take: itemsPerPage,
    }),
  ]);

  return NextResponse.json({
    data: products,
    total,
    page: pageNumber,
    totalPages: Math.ceil(total / itemsPerPage),
  });
}

export async function POST(req: Request) {
  const body = await req.json();
  const product = await prisma.product.create({ data: body });
  return NextResponse.json(product);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const { id, ...data } = body;
  const product = await prisma.product.update({
    where: { id },
    data,
  });
  return NextResponse.json(product);
}

export async function DELETE(req: Request) {
  const body = await req.json();
  const { id } = body;
  await prisma.product.delete({ where: { id } });
  return NextResponse.json({ success: true });
}

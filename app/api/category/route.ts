import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const categoryData = await prisma.category.findMany({
    select: { slug: true },
  });

  const subCategoryData = await prisma.subCategory.findMany({
    select: { slug: true },
  });

  return NextResponse.json({ categoryData, subCategoryData });
}

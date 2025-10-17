'use server';

import { revalidatePath } from 'next/cache';
import prisma from '@/prisma/client';
import { ReadonlyURLSearchParams, redirect } from 'next/navigation';

interface ReportProps {
  slug?: string;
  subSlug?: string | null;
}

export async function createReportAction(data: {
  title: string;
  slug: string;
  content: string;
  categorySlug: string;
  subCategorySlug: string;
}) {
  // TODO: validate the data

  const report = await prisma.report.create({
    data: data,
  });

  if (!report) {
    return { error: 'Failed to create the blog.' };
  } else {
    return { message: 'success' };
  }

  //revalidatePath('/');
  // redirect(`/blog/${post.slug}`)
}

export async function fetchReportsBySlug({ slug, subSlug }: ReportProps) {
  let reports, reportsBySubCategory, categoryData;

  if (slug) {
    reports = await prisma.category.findUnique({
      where: {
        slug: slug,
      },
      select: { report: true },
    });

    categoryData = await prisma.category.findUnique({
      where: {
        slug: slug,
      },

      select: {
        id: true,
        name: true,
        slug: true,
        createdAt: true,
        updatedAt: true,
        subCategory: {
          select: {
            id: true,
            name: true,
            slug: true,
            createdAt: true,
            updatedAt: true,
            categoryId: true,
          },
        },
      },
    });
  }

  if (subSlug) {
    reportsBySubCategory = await prisma.report.findMany({
      where: {
        subCategorySlug: subSlug,
      },
    });
  }

  // if (!reports || !reportsBySubCategory || !categoryData) {
  //   throw new Error('Something went wrong in fetchReportsBySlug Action ');
  // }

  return { reports, reportsBySubCategory, categoryData };
}

export async function fetchCatAndSubCategoryForNavigation() {
  const categories = await prisma.category.findMany({
    include: {
      subCategory: true,
    },
    orderBy: {
      name: 'asc',
    },
  });

  return categories;
}

export async function fetchReportByReportSlug({ slug }: { slug: string }) {
  const fetchedReports = await prisma.report.findUnique({
    where: {
      slug,
    },
  });

  return fetchedReports;
}

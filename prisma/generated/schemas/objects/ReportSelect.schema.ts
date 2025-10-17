import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryArgsObjectSchema } from './CategoryArgs.schema';
import { SubCategoryArgsObjectSchema } from './SubCategoryArgs.schema'

const makeSchema = () => z.object({
  id: z.boolean().optional(),
  reportId: z.boolean().optional(),
  title: z.boolean().optional(),
  slug: z.boolean().optional(),
  content: z.boolean().optional(),
  categorySlug: z.boolean().optional(),
  subCategorySlug: z.boolean().optional(),
  category: z.union([z.boolean(), z.lazy(() => CategoryArgsObjectSchema)]).optional(),
  subCategory: z.union([z.boolean(), z.lazy(() => SubCategoryArgsObjectSchema)]).optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional()
}).strict();
export const ReportSelectObjectSchema: z.ZodType<Prisma.ReportSelect> = makeSchema() as unknown as z.ZodType<Prisma.ReportSelect>;
export const ReportSelectObjectZodSchema = makeSchema();

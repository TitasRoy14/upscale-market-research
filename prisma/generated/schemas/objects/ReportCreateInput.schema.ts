import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryCreateNestedOneWithoutReportInputObjectSchema } from './CategoryCreateNestedOneWithoutReportInput.schema';
import { SubCategoryCreateNestedOneWithoutReportInputObjectSchema } from './SubCategoryCreateNestedOneWithoutReportInput.schema'

const makeSchema = () => z.object({
  reportId: z.string().optional(),
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  category: z.lazy(() => CategoryCreateNestedOneWithoutReportInputObjectSchema),
  subCategory: z.lazy(() => SubCategoryCreateNestedOneWithoutReportInputObjectSchema)
}).strict();
export const ReportCreateInputObjectSchema: z.ZodType<Prisma.ReportCreateInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportCreateInput>;
export const ReportCreateInputObjectZodSchema = makeSchema();

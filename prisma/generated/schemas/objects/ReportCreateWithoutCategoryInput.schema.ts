import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryCreateNestedOneWithoutReportInputObjectSchema } from './SubCategoryCreateNestedOneWithoutReportInput.schema'

const makeSchema = () => z.object({
  reportId: z.string().optional(),
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  subCategory: z.lazy(() => SubCategoryCreateNestedOneWithoutReportInputObjectSchema)
}).strict();
export const ReportCreateWithoutCategoryInputObjectSchema: z.ZodType<Prisma.ReportCreateWithoutCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportCreateWithoutCategoryInput>;
export const ReportCreateWithoutCategoryInputObjectZodSchema = makeSchema();

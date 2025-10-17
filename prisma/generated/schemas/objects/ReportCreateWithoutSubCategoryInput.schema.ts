import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryCreateNestedOneWithoutReportInputObjectSchema } from './CategoryCreateNestedOneWithoutReportInput.schema'

const makeSchema = () => z.object({
  reportId: z.string().optional(),
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  category: z.lazy(() => CategoryCreateNestedOneWithoutReportInputObjectSchema)
}).strict();
export const ReportCreateWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.ReportCreateWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportCreateWithoutSubCategoryInput>;
export const ReportCreateWithoutSubCategoryInputObjectZodSchema = makeSchema();

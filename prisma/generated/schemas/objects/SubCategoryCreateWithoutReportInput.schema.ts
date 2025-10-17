import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryCreateNestedOneWithoutSubCategoryInputObjectSchema } from './CategoryCreateNestedOneWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  id: z.string().optional(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  category: z.lazy(() => CategoryCreateNestedOneWithoutSubCategoryInputObjectSchema)
}).strict();
export const SubCategoryCreateWithoutReportInputObjectSchema: z.ZodType<Prisma.SubCategoryCreateWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryCreateWithoutReportInput>;
export const SubCategoryCreateWithoutReportInputObjectZodSchema = makeSchema();

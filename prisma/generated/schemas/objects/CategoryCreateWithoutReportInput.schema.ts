import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryCreateNestedManyWithoutCategoryInputObjectSchema } from './SubCategoryCreateNestedManyWithoutCategoryInput.schema'

const makeSchema = () => z.object({
  id: z.string().optional(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  subCategory: z.lazy(() => SubCategoryCreateNestedManyWithoutCategoryInputObjectSchema).optional()
}).strict();
export const CategoryCreateWithoutReportInputObjectSchema: z.ZodType<Prisma.CategoryCreateWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryCreateWithoutReportInput>;
export const CategoryCreateWithoutReportInputObjectZodSchema = makeSchema();

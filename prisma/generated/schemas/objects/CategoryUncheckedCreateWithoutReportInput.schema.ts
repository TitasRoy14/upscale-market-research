import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryUncheckedCreateNestedManyWithoutCategoryInputObjectSchema } from './SubCategoryUncheckedCreateNestedManyWithoutCategoryInput.schema'

const makeSchema = () => z.object({
  id: z.string().optional(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  subCategory: z.lazy(() => SubCategoryUncheckedCreateNestedManyWithoutCategoryInputObjectSchema).optional()
}).strict();
export const CategoryUncheckedCreateWithoutReportInputObjectSchema: z.ZodType<Prisma.CategoryUncheckedCreateWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryUncheckedCreateWithoutReportInput>;
export const CategoryUncheckedCreateWithoutReportInputObjectZodSchema = makeSchema();

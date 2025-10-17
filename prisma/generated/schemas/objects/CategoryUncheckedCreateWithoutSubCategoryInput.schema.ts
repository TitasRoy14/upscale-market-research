import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportUncheckedCreateNestedManyWithoutCategoryInputObjectSchema } from './ReportUncheckedCreateNestedManyWithoutCategoryInput.schema'

const makeSchema = () => z.object({
  id: z.string().optional(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  report: z.lazy(() => ReportUncheckedCreateNestedManyWithoutCategoryInputObjectSchema).optional()
}).strict();
export const CategoryUncheckedCreateWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.CategoryUncheckedCreateWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryUncheckedCreateWithoutSubCategoryInput>;
export const CategoryUncheckedCreateWithoutSubCategoryInputObjectZodSchema = makeSchema();

import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportCreateNestedManyWithoutCategoryInputObjectSchema } from './ReportCreateNestedManyWithoutCategoryInput.schema'

const makeSchema = () => z.object({
  id: z.string().optional(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  report: z.lazy(() => ReportCreateNestedManyWithoutCategoryInputObjectSchema).optional()
}).strict();
export const CategoryCreateWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.CategoryCreateWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryCreateWithoutSubCategoryInput>;
export const CategoryCreateWithoutSubCategoryInputObjectZodSchema = makeSchema();

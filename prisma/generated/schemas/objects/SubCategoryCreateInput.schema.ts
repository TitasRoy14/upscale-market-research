import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryCreateNestedOneWithoutSubCategoryInputObjectSchema } from './CategoryCreateNestedOneWithoutSubCategoryInput.schema';
import { ReportCreateNestedManyWithoutSubCategoryInputObjectSchema } from './ReportCreateNestedManyWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  id: z.string().optional(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  category: z.lazy(() => CategoryCreateNestedOneWithoutSubCategoryInputObjectSchema),
  report: z.lazy(() => ReportCreateNestedManyWithoutSubCategoryInputObjectSchema)
}).strict();
export const SubCategoryCreateInputObjectSchema: z.ZodType<Prisma.SubCategoryCreateInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryCreateInput>;
export const SubCategoryCreateInputObjectZodSchema = makeSchema();

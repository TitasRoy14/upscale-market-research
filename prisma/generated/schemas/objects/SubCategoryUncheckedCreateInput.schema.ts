import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportUncheckedCreateNestedManyWithoutSubCategoryInputObjectSchema } from './ReportUncheckedCreateNestedManyWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  id: z.string().optional(),
  name: z.string(),
  slug: z.string(),
  categoryId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  report: z.lazy(() => ReportUncheckedCreateNestedManyWithoutSubCategoryInputObjectSchema)
}).strict();
export const SubCategoryUncheckedCreateInputObjectSchema: z.ZodType<Prisma.SubCategoryUncheckedCreateInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryUncheckedCreateInput>;
export const SubCategoryUncheckedCreateInputObjectZodSchema = makeSchema();

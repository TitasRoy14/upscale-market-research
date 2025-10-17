import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportUncheckedCreateNestedManyWithoutSubCategoryInputObjectSchema } from './ReportUncheckedCreateNestedManyWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  id: z.string().optional(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  report: z.lazy(() => ReportUncheckedCreateNestedManyWithoutSubCategoryInputObjectSchema).optional()
}).strict();
export const SubCategoryUncheckedCreateWithoutCategoryInputObjectSchema: z.ZodType<Prisma.SubCategoryUncheckedCreateWithoutCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryUncheckedCreateWithoutCategoryInput>;
export const SubCategoryUncheckedCreateWithoutCategoryInputObjectZodSchema = makeSchema();

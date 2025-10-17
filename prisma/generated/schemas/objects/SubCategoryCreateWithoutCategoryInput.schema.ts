import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportCreateNestedManyWithoutSubCategoryInputObjectSchema } from './ReportCreateNestedManyWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  id: z.string().optional(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  report: z.lazy(() => ReportCreateNestedManyWithoutSubCategoryInputObjectSchema).optional()
}).strict();
export const SubCategoryCreateWithoutCategoryInputObjectSchema: z.ZodType<Prisma.SubCategoryCreateWithoutCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryCreateWithoutCategoryInput>;
export const SubCategoryCreateWithoutCategoryInputObjectZodSchema = makeSchema();

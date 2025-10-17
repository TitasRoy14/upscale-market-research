import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryUpdateWithoutReportInputObjectSchema } from './CategoryUpdateWithoutReportInput.schema';
import { CategoryUncheckedUpdateWithoutReportInputObjectSchema } from './CategoryUncheckedUpdateWithoutReportInput.schema';
import { CategoryCreateWithoutReportInputObjectSchema } from './CategoryCreateWithoutReportInput.schema';
import { CategoryUncheckedCreateWithoutReportInputObjectSchema } from './CategoryUncheckedCreateWithoutReportInput.schema';
import { CategoryWhereInputObjectSchema } from './CategoryWhereInput.schema'

const makeSchema = () => z.object({
  update: z.union([z.lazy(() => CategoryUpdateWithoutReportInputObjectSchema), z.lazy(() => CategoryUncheckedUpdateWithoutReportInputObjectSchema)]),
  create: z.union([z.lazy(() => CategoryCreateWithoutReportInputObjectSchema), z.lazy(() => CategoryUncheckedCreateWithoutReportInputObjectSchema)]),
  where: z.lazy(() => CategoryWhereInputObjectSchema).optional()
}).strict();
export const CategoryUpsertWithoutReportInputObjectSchema: z.ZodType<Prisma.CategoryUpsertWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryUpsertWithoutReportInput>;
export const CategoryUpsertWithoutReportInputObjectZodSchema = makeSchema();

import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryWhereInputObjectSchema } from './CategoryWhereInput.schema';
import { CategoryUpdateWithoutReportInputObjectSchema } from './CategoryUpdateWithoutReportInput.schema';
import { CategoryUncheckedUpdateWithoutReportInputObjectSchema } from './CategoryUncheckedUpdateWithoutReportInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => CategoryWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => CategoryUpdateWithoutReportInputObjectSchema), z.lazy(() => CategoryUncheckedUpdateWithoutReportInputObjectSchema)])
}).strict();
export const CategoryUpdateToOneWithWhereWithoutReportInputObjectSchema: z.ZodType<Prisma.CategoryUpdateToOneWithWhereWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryUpdateToOneWithWhereWithoutReportInput>;
export const CategoryUpdateToOneWithWhereWithoutReportInputObjectZodSchema = makeSchema();
